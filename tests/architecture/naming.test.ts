import { describe, expect, it } from "vitest";
import { findI33Violation, findRn84Violation, splitWords } from "./naming.ts";

describe("splitWords", () => {
  it("splits snake, kebab, camel and Pascal case", () => {
    expect(splitWords("order_item")).toEqual(["order", "item"]);
    expect(splitWords("sort-order")).toEqual(["sort", "order"]);
    expect(splitWords("seedBalance")).toEqual(["seed", "balance"]);
    expect(splitWords("AppEvent")).toEqual(["app", "event"]);
    expect(splitWords("HTTPStore")).toEqual(["http", "store"]);
  });
});

describe("I33: no currency, wallet, shop, product or order", () => {
  it.each(["app_event", "sequence", "restore", "position", "ledger_entry", "xp_balance", "seed", "storeroom"])("%s passes", (name) =>
    expect(findI33Violation(name)).toBeNull(),
  );

  it.each([
    ["product", "product"],
    ["order_item", "order"],
    ["wallet", "wallet"],
    ["sort_order", "order"],
    ["seed_balance", "seed_balance"],
    ["seedBalance", "seed_balance"],
    ["coin-shop", "shop"],
    ["purchase", "purchase"],
    ["orders", "order"],
  ])("%s fails (%s)", (name, term) => expect(findI33Violation(name)).toBe(term));
});

describe("RN-84: no Sefirot on the server", () => {
  it.each(["learning_event", "tree_projection", "competency_code", "method"])("%s passes", (name) => expect(findRn84Violation(name)).toBeNull());

  it.each([
    ["sefirot_link", "sefirot"],
    ["chesed_gevurah", "chesed_gevurah"],
    ["sefiraId", "sefira"],
    ["node-malchut", "malchut"],
    ["netzachHod", "netzach_hod"],
  ])("%s fails (%s)", (name, term) => expect(findRn84Violation(name)).toBe(term));
});
