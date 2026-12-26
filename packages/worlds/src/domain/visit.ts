import { can, COMMON_LAW_VERSION, isBlocked, type Block, type Result, type Role, type World } from "./ethics.ts";

/** The code itself never reaches the domain: infra finds the invitation by hash. */
export interface Invitation {
  readonly worldId: string;
  readonly expiresAt: Date;
  readonly usedById: string | null;
  readonly revoked: boolean;
}

/** Born from a recommendation by affinity; the owner answers. */
export interface VisitRequest {
  readonly worldId: string;
  readonly requesterId: string;
  readonly status: "pending" | "approved" | "declined";
}

export interface Visit {
  readonly worldId: string;
  readonly visitorId: string;
  readonly lawVersion: number;
  readonly startedAt: Date;
  readonly endedAt: Date | null;
}

export type Entry =
  | { readonly type: "invitation"; readonly invitation: Invitation }
  | { readonly type: "request"; readonly request: VisitRequest };

/** Hypothesis [H]: stops one person from knocking on every door. */
export const MAX_REQUESTS_PER_DAY = 5;

/**
 * Whoever may knock. A block looks the same as a closed world, so nobody learns that they were blocked.
 */
function doorIsOpen(world: World, personId: string, blocks: readonly Block[]): boolean {
  return world.rules.open && personId !== world.ownerId && !isBlocked(world.ownerId, personId, blocks);
}

export function requestVisit(input: {
  readonly world: World;
  readonly requesterId: string;
  readonly requestsToday: number;
  readonly previous: readonly VisitRequest[];
  readonly blocks: readonly Block[];
}): Result<VisitRequest, "world_closed" | "already_asked" | "too_many_requests"> {
  const { world, requesterId, requestsToday, previous, blocks } = input;
  if (!doorIsOpen(world, requesterId, blocks) || !world.rules.recommendable) {
    return { ok: false, reason: "world_closed" };
  }
  // Same answer while waiting and after a "no": nobody insists, and nobody is told that they were refused.
  if (previous.some((request) => request.worldId === world.id && request.requesterId === requesterId)) {
    return { ok: false, reason: "already_asked" };
  }
  if (requestsToday >= MAX_REQUESTS_PER_DAY) return { ok: false, reason: "too_many_requests" };
  return { ok: true, value: { worldId: world.id, requesterId, status: "pending" } };
}

export function answerRequest(
  world: World,
  request: VisitRequest,
  actorId: string,
  accept: boolean,
): Result<VisitRequest, "not_the_owner" | "already_answered"> {
  if (request.worldId !== world.id || actorId !== world.ownerId) return { ok: false, reason: "not_the_owner" };
  if (request.status !== "pending") return { ok: false, reason: "already_answered" };
  return { ok: true, value: { ...request, status: accept ? "approved" : "declined" } };
}

/** Infra must mark the invitation as used in the same transaction that saves the visit. */
export function startVisit(input: {
  readonly world: World;
  readonly visitorId: string;
  readonly entry: Entry;
  readonly acceptedLawVersion: number | null;
  readonly blocks: readonly Block[];
  readonly now: Date;
}): Result<Visit, "world_closed" | "entry_invalid" | "ethics_not_accepted"> {
  const { world, visitorId, entry, acceptedLawVersion, blocks, now } = input;
  if (!doorIsOpen(world, visitorId, blocks)) return { ok: false, reason: "world_closed" };
  if (!entryIsValid(world, visitorId, entry, now)) return { ok: false, reason: "entry_invalid" };
  if (acceptedLawVersion !== COMMON_LAW_VERSION) return { ok: false, reason: "ethics_not_accepted" };
  return {
    ok: true,
    value: { worldId: world.id, visitorId, lawVersion: acceptedLawVersion, startedAt: now, endedAt: null },
  };
}

function entryIsValid(world: World, visitorId: string, entry: Entry, now: Date): boolean {
  if (entry.type === "request") {
    const { request } = entry;
    return request.worldId === world.id && request.requesterId === visitorId && request.status === "approved";
  }
  const { invitation } = entry;
  return (
    invitation.worldId === world.id &&
    !invitation.revoked &&
    invitation.usedById === null &&
    invitation.expiresAt.getTime() > now.getTime()
  );
}

/** Role of a person in a world right now. Closing the world or blocking ends the visit at once. */
export function roleIn(world: World, personId: string, visit: Visit | null, blocks: readonly Block[]): Role {
  if (personId === world.ownerId) return "owner";
  const active =
    visit !== null &&
    visit.worldId === world.id &&
    visit.visitorId === personId &&
    visit.endedAt === null &&
    doorIsOpen(world, personId, blocks);
  return active ? "visitor" : "outsider";
}

/** Either side ends the visit, with no reason asked. */
export function endVisit(world: World, visit: Visit, actorId: string, now: Date): Result<Visit, "not_in_the_visit"> {
  const takesPart = visit.worldId === world.id && (actorId === visit.visitorId || actorId === world.ownerId);
  if (!takesPart) return { ok: false, reason: "not_in_the_visit" };
  return { ok: true, value: visit.endedAt === null ? { ...visit, endedAt: now } : visit };
}

export interface Exhibit {
  readonly id: string;
  readonly worldId: string;
  /** Who taught it. In a copy received as a gift it is not the owner of the world. */
  readonly authorId: string;
  readonly exposed: boolean;
}

/** Hidden exhibits are simply absent: the visitor is never told that they exist. */
export function visibleExhibits<T extends Exhibit>(world: World, role: Role, exhibits: readonly T[]): readonly T[] {
  return exhibits.filter(
    (exhibit) =>
      exhibit.worldId === world.id && can(exhibit.exposed ? "view_exposed" : "view_hidden", role, world.rules),
  );
}

/** Closed list: the characters talk with ready-made phrases. The text shown lives with the content, by id. */
export const PHRASE_IDS = [
  "hello",
  "teach_me_this",
  "may_i_show_you_something",
  "i_learned_from_you",
  "thank_you",
  "not_now",
  "goodbye",
] as const;

export type PhraseId = (typeof PHRASE_IDS)[number];

export function sayPhrase(world: World, role: Role, phrase: string): Result<PhraseId, "not_allowed" | "unknown_phrase"> {
  if (!can("say_phrase", role, world.rules)) return { ok: false, reason: "not_allowed" };
  const known = PHRASE_IDS.find((id) => id === phrase);
  return known === undefined ? { ok: false, reason: "unknown_phrase" } : { ok: true, value: known };
}
