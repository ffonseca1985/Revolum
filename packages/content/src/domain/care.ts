import { error, warning, type Issue } from "./issues.ts";
import type { Contacts, Flags } from "./schemas.ts";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS);
}

/** Date a contact expires: verified_at + max_age_days (RN-61). */
export function expiresOn(verifiedAt: string, maxAgeDays: number): string {
  return new Date(Date.parse(`${verifiedAt}T00:00:00Z`) + maxAgeDays * DAY_MS).toISOString().slice(0, 10);
}

/**
 * RF-23 CA2: a contact verified more than `max_age_days` ago fails the build when content/ changed and only warns
 * otherwise, so a security fix elsewhere is never blocked.
 */
export function contactValidityIssues(file: string, contacts: Contacts, today: string, contentChanged: boolean): Issue[] {
  return contacts.contacts.flatMap((contact, index) => {
    const age = daysBetween(contact.verified_at, today);
    if (age <= contacts.max_age_days) return [];
    const message = `o contato ${contact.name} (${contact.number}) foi verificado há ${age} dias (limite ${contacts.max_age_days}); revalide e atualize verified_at`;
    const field = `contacts.${index}.verified_at`;
    return [contentChanged ? error(file, "RF-23", message, field) : warning(file, "RF-23", message, field)];
  });
}

/** Contacts that expire within `withinDays` from today (scheduled job, RF-23 CA2). */
export function contactsExpiringSoon(contacts: Contacts, today: string, withinDays: number): { code: string; name: string; expires_on: string }[] {
  return contacts.contacts
    .map((contact) => ({ code: contact.code, name: contact.name, expires_on: expiresOn(contact.verified_at, contacts.max_age_days) }))
    .filter((contact) => daysBetween(today, contact.expires_on) <= withinDays);
}

/** RN-52: every flag block points to contacts and services that exist. */
export function flagReferenceIssues(file: string, flags: Flags, contacts: Contacts | undefined): Issue[] {
  if (!contacts) return [];
  const codes = new Set(contacts.contacts.map((c) => c.code));
  const services = new Set(contacts.services.map((s) => s.code));
  return Object.entries(flags.flags).flatMap(([flag, lines]) =>
    lines.flatMap((line, index) => {
      if ("contact" in line && !codes.has(line.contact)) return [error(file, "RN-52", `contato desconhecido: ${line.contact}`, `flags.${flag}.${index}`)];
      if ("service" in line && !services.has(line.service)) return [error(file, "RN-52", `serviço desconhecido: ${line.service}`, `flags.${flag}.${index}`)];
      return [];
    }),
  );
}
