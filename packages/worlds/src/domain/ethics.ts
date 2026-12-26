/** Two layers of ethics: the common law, equal in every world, and the house rules chosen by the owner. */

/** Bump when the common law changes: visitors must accept the current version at the door. */
export const COMMON_LAW_VERSION = 1;

export const COMMON_LAW = [
  "nothing_is_taken",
  "no_humiliation_threat_or_scam",
  "leave_at_any_time",
  "faith_is_never_imposed",
  "help_always_visible",
  "reports_go_to_the_team",
] as const;

/** Closed list, so that no world can invent an abusive rule. A new world starts closed. */
export interface HouseRules {
  readonly open: boolean;
  readonly recommendable: boolean;
  readonly acceptsGifts: boolean;
  readonly acceptsTalk: boolean;
}

export const NEW_WORLD_RULES: HouseRules = {
  open: false,
  recommendable: false,
  acceptsGifts: false,
  acceptsTalk: false,
};

export interface World {
  readonly id: string;
  readonly ownerId: string;
  readonly rules: HouseRules;
}

/** One person blocked another. It works both ways, whoever did it. */
export interface Block {
  readonly byId: string;
  readonly blockedId: string;
}

export type Result<T, E extends string> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly reason: E };

export type Role = "owner" | "visitor" | "outsider";

export type Action =
  | "edit_world"
  | "view_hidden"
  | "view_exposed"
  | "offer_gift"
  | "say_phrase"
  | "leave"
  | "block"
  | "report"
  | "get_help";

/** Common law: no house rule and no role takes these away. */
const ALWAYS_ALLOWED: ReadonlySet<Action> = new Set<Action>(["leave", "block", "report", "get_help"]);

export function can(action: Action, role: Role, rules: HouseRules): boolean {
  if (ALWAYS_ALLOWED.has(action)) return true;
  if (role === "owner") return true;
  if (role === "outsider") return false;
  switch (action) {
    case "view_exposed":
      return true;
    case "offer_gift":
      return rules.acceptsGifts;
    case "say_phrase":
      return rules.acceptsTalk;
    default:
      return false;
  }
}

export function isBlocked(a: string, b: string, blocks: readonly Block[]): boolean {
  return blocks.some(
    ({ byId, blockedId }) => (byId === a && blockedId === b) || (byId === b && blockedId === a),
  );
}

/** Only whoever blocked can undo it; a block made by the other side stays. */
export function unblock(blocks: readonly Block[], actorId: string, blockedId: string): readonly Block[] {
  return blocks.filter((block) => !(block.byId === actorId && block.blockedId === blockedId));
}

export function changeHouseRules(world: World, actorId: string, rules: HouseRules): Result<World, "not_the_owner"> {
  if (actorId !== world.ownerId) return { ok: false, reason: "not_the_owner" };
  return { ok: true, value: { ...world, rules } };
}
