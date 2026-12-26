import { can, isBlocked, type Block, type Result, type World } from "./ethics.ts";
import { roleIn, visibleExhibits, type Exhibit, type Visit } from "./visit.ts";

/** Something one person offers to another. It becomes a copy only when the receiver accepts. */
export interface Gift {
  readonly exhibitId: string;
  readonly giverId: string;
  readonly receiverId: string;
  readonly status: "offered" | "accepted" | "declined";
}

/** What reaches the receiver. The original stays with the giver, whose authorship goes along. */
export interface GiftCopy {
  readonly sourceExhibitId: string;
  readonly taughtById: string;
  readonly ownerId: string;
}

/**
 * Offers happen inside an active visit, in either direction. `exhibitOwnerId` is the owner of the world the exhibit
 * comes from: nobody gives what is not theirs. A copy may be shown, but only its author gives it onward.
 */
export function offerGift(input: {
  readonly world: World;
  readonly visit: Visit;
  readonly giverId: string;
  readonly exhibit: Exhibit;
  readonly exhibitOwnerId: string;
  readonly previous: readonly Gift[];
  readonly blocks: readonly Block[];
}): Result<Gift, "not_allowed" | "not_yours" | "already_offered"> {
  const { world, visit, giverId, exhibit, exhibitOwnerId, previous, blocks } = input;
  const visitIsActive = roleIn(world, visit.visitorId, visit, blocks) === "visitor";
  if (!visitIsActive || !can("offer_gift", roleIn(world, giverId, visit, blocks), world.rules)) {
    return { ok: false, reason: "not_allowed" };
  }
  if (exhibitOwnerId !== giverId || exhibit.authorId !== giverId) return { ok: false, reason: "not_yours" };
  const receiverId = giverId === world.ownerId ? visit.visitorId : world.ownerId;
  // Same answer for waiting, accepted and declined, so that a "not now" is not turned into insistence.
  if (previous.some((gift) => gift.exhibitId === exhibit.id && gift.receiverId === receiverId)) {
    return { ok: false, reason: "already_offered" };
  }
  return { ok: true, value: { exhibitId: exhibit.id, giverId, receiverId, status: "offered" } };
}

/** "Me ensina isso?", pointing at an exhibit. It is only a question: the owner still has to offer. */
export interface Wish {
  readonly worldId: string;
  readonly exhibitId: string;
  readonly fromId: string;
}

export function askToLearn(input: {
  readonly world: World;
  readonly visit: Visit;
  readonly exhibit: Exhibit;
  readonly blocks: readonly Block[];
}): Result<Wish, "not_allowed" | "not_theirs_to_give"> {
  const { world, visit, exhibit, blocks } = input;
  const role = roleIn(world, visit.visitorId, visit, blocks);
  const visible = visibleExhibits(world, role, [exhibit]).length > 0;
  if (role !== "visitor" || !visible || !can("say_phrase", role, world.rules)) {
    return { ok: false, reason: "not_allowed" };
  }
  if (exhibit.authorId !== world.ownerId) return { ok: false, reason: "not_theirs_to_give" };
  return { ok: true, value: { worldId: world.id, exhibitId: exhibit.id, fromId: visit.visitorId } };
}

/** The only function that creates a copy. */
export function acceptGift(
  gift: Gift,
  actorId: string,
  blocks: readonly Block[],
): Result<{ readonly gift: Gift; readonly copy: GiftCopy }, "not_the_receiver" | "not_offered"> {
  if (actorId !== gift.receiverId) return { ok: false, reason: "not_the_receiver" };
  if (gift.status !== "offered" || isBlocked(gift.giverId, gift.receiverId, blocks)) {
    return { ok: false, reason: "not_offered" };
  }
  return {
    ok: true,
    value: {
      gift: { ...gift, status: "accepted" },
      copy: { sourceExhibitId: gift.exhibitId, taughtById: gift.giverId, ownerId: gift.receiverId },
    },
  };
}

export function declineGift(gift: Gift, actorId: string): Result<Gift, "not_the_receiver" | "not_offered"> {
  if (actorId !== gift.receiverId) return { ok: false, reason: "not_the_receiver" };
  if (gift.status !== "offered") return { ok: false, reason: "not_offered" };
  return { ok: true, value: { ...gift, status: "declined" } };
}
