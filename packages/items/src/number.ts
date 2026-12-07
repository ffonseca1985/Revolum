/**
 * Brazilian number reading and writing (RN-31, RN-33).
 *
 * Canonical form: what `normalizeNumber` returns and what an instance stores as `answer`. Plain digits, "." as the
 * decimal mark, no leading zeros, no trailing decimal zeros: "6.5", "77", "1500", "29.4". Comparing canonical
 * strings is exact; no floating point is involved.
 */

const THOUSANDS = /^\d{1,3}(\.\d{3})+$/;
const DIGITS = /^\d*$/;

function canonical(negative: boolean, integerPart: string, fraction: string): string | null {
  if (integerPart === "" && fraction === "") return null;
  const integer = integerPart.replace(/^0+(?=\d)/, "") || "0";
  const decimals = fraction.replace(/0+$/, "");
  const body = decimals ? `${integer}.${decimals}` : integer;
  return negative && body !== "0" ? `-${body}` : body;
}

/**
 * Reads a typed number the Brazilian way (RN-31): drops "R$" and spaces, accepts "." as thousands separator and ","
 * as decimal mark. A lone "." followed by 1, 2 or 4+ digits is read as a decimal point ("6.50" = 6,5); followed by
 * exactly 3 digits it is a thousands separator ("1.050" = 1050). Returns the canonical form, or null if the text is
 * not a number.
 */
export function normalizeNumber(raw: string): string | null {
  let text = raw.replace(/r\$/gi, "").replace(/\s+/g, "");
  const negative = text.startsWith("-");
  if (negative) text = text.slice(1);
  if (!/^[\d.,]+$/.test(text)) return null;

  const commaParts = text.split(",");
  if (commaParts.length > 2) return null;
  if (commaParts.length === 2) {
    const [integerPart = "", fraction = ""] = commaParts;
    if (fraction === "" || !DIGITS.test(fraction)) return null;
    if (integerPart.includes(".") && !THOUSANDS.test(integerPart)) return null;
    return canonical(negative, integerPart.replaceAll(".", ""), fraction);
  }
  if (THOUSANDS.test(text)) return canonical(negative, text.replaceAll(".", ""), "");
  const dotParts = text.split(".");
  if (dotParts.length > 2) return null;
  const [integerPart = "", fraction = ""] = dotParts;
  if (dotParts.length === 2 && fraction === "") return null;
  return canonical(negative, integerPart, fraction);
}

/** Canonical form of a non-negative amount in cents: 650 -> "6.5", 7700 -> "77". */
export function centsToCanonical(cents: number): string {
  return canonical(false, String(Math.floor(cents / 100)), String(cents % 100).padStart(2, "0")) ?? "0";
}

/** Whole number the Brazilian way, with "." between thousands: 1000 -> "1.000", 709 -> "709". */
export function formatInteger(integer: number): string {
  return String(integer).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Money always with 2 decimals (RN-33): 150000 -> "R$ 1.500,00". */
export function formatMoney(cents: number): string {
  const integer = Math.floor(cents / 100);
  const fraction = String(cents % 100).padStart(2, "0");
  return `R$ ${formatInteger(integer)},${fraction}`;
}
