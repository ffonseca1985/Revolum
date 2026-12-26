import fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  acceptGift,
  answerRequest,
  askToLearn,
  can,
  changeHouseRules,
  COMMON_LAW_VERSION,
  declineGift,
  endVisit,
  MAX_REQUESTS_PER_DAY,
  NEW_WORLD_RULES,
  offerGift,
  recommendWorlds,
  requestVisit,
  roleIn,
  sayPhrase,
  startVisit,
  unblock,
  visibleExhibits,
  type Action,
  type AffinityProfile,
  type Block,
  type HouseRules,
  type Invitation,
  type Visit,
  type World,
} from "./index.ts";

const now = new Date("2026-12-23T12:00:00Z");
const later = new Date("2026-12-24T12:00:00Z");
const OPEN: HouseRules = { open: true, recommendable: true, acceptsGifts: true, acceptsTalk: true };
const world: World = { id: "w-ana", ownerId: "ana", rules: OPEN };
const invitation: Invitation = { worldId: world.id, expiresAt: later, usedById: null, revoked: false };
const visit: Visit = {
  worldId: world.id,
  visitorId: "beto",
  lawVersion: COMMON_LAW_VERSION,
  startedAt: now,
  endedAt: null,
};
const blocked: Block[] = [{ byId: "ana", blockedId: "beto" }];
const enter = (over: Partial<Parameters<typeof startVisit>[0]> = {}) =>
  startVisit({
    world,
    visitorId: "beto",
    entry: { type: "invitation", invitation },
    acceptedLawVersion: COMMON_LAW_VERSION,
    blocks: [],
    now,
    ...over,
  });

const rulesArb = fc.record({
  open: fc.boolean(),
  recommendable: fc.boolean(),
  acceptsGifts: fc.boolean(),
  acceptsTalk: fc.boolean(),
});

describe("ethics", () => {
  it("no house rule takes away leaving, blocking, reporting or help", () => {
    const always: Action[] = ["leave", "block", "report", "get_help"];
    fc.assert(
      fc.property(rulesArb, fc.constantFrom("owner", "visitor", "outsider"), (rules, role) =>
        always.every((action) => can(action, role, rules)),
      ),
    );
  });

  it("no house rule lets a guest edit the world or see what is hidden", () => {
    fc.assert(
      fc.property(rulesArb, (rules) => !can("edit_world", "visitor", rules) && !can("view_hidden", "visitor", rules)),
    );
  });

  it("a new world starts closed, and only the owner changes the rules", () => {
    expect(Object.values(NEW_WORLD_RULES)).toEqual([false, false, false, false]);
    expect(changeHouseRules(world, "beto", NEW_WORLD_RULES)).toEqual({ ok: false, reason: "not_the_owner" });
    expect(changeHouseRules(world, "ana", NEW_WORLD_RULES).ok).toBe(true);
  });
});

describe("block", () => {
  it("only whoever blocked can undo it", () => {
    expect(unblock(blocked, "beto", "ana")).toEqual(blocked);
    expect(unblock(blocked, "ana", "beto")).toEqual([]);
  });
});

describe("visit", () => {
  it("enters by invitation after accepting the ethics", () => {
    expect(enter()).toEqual({ ok: true, value: visit });
    expect(enter({ acceptedLawVersion: null })).toEqual({ ok: false, reason: "ethics_not_accepted" });
    expect(enter({ acceptedLawVersion: COMMON_LAW_VERSION - 1 }).ok).toBe(false);
  });

  it.each([
    ["expired", { expiresAt: now }],
    ["used", { usedById: "caio" }],
    ["revoked", { revoked: true }],
    ["of another world", { worldId: "w-other" }],
  ])("refuses an invitation %s", (_, over) => {
    expect(enter({ entry: { type: "invitation", invitation: { ...invitation, ...over } } })).toEqual({
      ok: false,
      reason: "entry_invalid",
    });
  });

  it("a blocked person sees the same answer as at a closed world", () => {
    const closed = enter({ world: { ...world, rules: { ...OPEN, open: false } } });
    expect(enter({ blocks: blocked })).toEqual(closed);
    expect(closed).toEqual({ ok: false, reason: "world_closed" });
  });

  it("enters by affinity only after the owner says yes", () => {
    const asked = requestVisit({ world, requesterId: "beto", requestsToday: 0, previous: [], blocks: [] });
    if (!asked.ok) throw new Error(asked.reason);
    expect(enter({ entry: { type: "request", request: asked.value } }).ok).toBe(false);
    expect(answerRequest(world, asked.value, "beto", true)).toEqual({ ok: false, reason: "not_the_owner" });
    const yes = answerRequest(world, asked.value, "ana", true);
    if (!yes.ok) throw new Error(yes.reason);
    expect(enter({ entry: { type: "request", request: yes.value } }).ok).toBe(true);
    expect(enter({ visitorId: "caio", entry: { type: "request", request: yes.value } }).ok).toBe(false);
    const no = answerRequest(world, asked.value, "ana", false);
    if (!no.ok) throw new Error(no.reason);
    expect(enter({ entry: { type: "request", request: no.value } }).ok).toBe(false);
  });

  it("asks once: waiting and refused give the same answer", () => {
    const ask = (status: "pending" | "declined") =>
      requestVisit({
        world,
        requesterId: "beto",
        requestsToday: 1,
        previous: [{ worldId: world.id, requesterId: "beto", status }],
        blocks: [],
      });
    expect(ask("declined")).toEqual({ ok: false, reason: "already_asked" });
    expect(ask("pending")).toEqual(ask("declined"));
  });

  it("limits requests per day and respects a world that is not recommendable", () => {
    const ask = { world, requesterId: "beto", requestsToday: MAX_REQUESTS_PER_DAY, previous: [], blocks: [] };
    expect(requestVisit(ask)).toEqual({ ok: false, reason: "too_many_requests" });
    const hidden = { ...world, rules: { ...OPEN, recommendable: false } };
    expect(requestVisit({ ...ask, world: hidden, requestsToday: 0 })).toEqual({ ok: false, reason: "world_closed" });
  });

  it("ending, blocking or closing the world ends access at once", () => {
    expect(roleIn(world, "beto", visit, [])).toBe("visitor");
    const ended = endVisit(world, visit, "beto", now);
    if (!ended.ok) throw new Error(ended.reason);
    expect(roleIn(world, "beto", ended.value, [])).toBe("outsider");
    expect(endVisit(world, visit, "ana", now).ok).toBe(true);
    expect(endVisit(world, visit, "caio", now).ok).toBe(false);
    expect(roleIn(world, "beto", visit, blocked)).toBe("outsider");
    expect(roleIn({ ...world, rules: NEW_WORLD_RULES }, "beto", visit, [])).toBe("outsider");
    expect(roleIn(world, "caio", visit, [])).toBe("outsider");
  });

  it("shows only what is exposed, and nothing to an outsider", () => {
    const shown = { id: "bread", worldId: world.id, authorId: "ana", exposed: true };
    const hidden = { id: "secret", worldId: world.id, authorId: "ana", exposed: false };
    expect(visibleExhibits(world, "visitor", [shown, hidden])).toEqual([shown]);
    expect(visibleExhibits(world, "outsider", [shown, hidden])).toEqual([]);
    expect(visibleExhibits(world, "owner", [shown, hidden])).toEqual([shown, hidden]);
  });

  it("characters say only ready-made phrases", () => {
    expect(sayPhrase(world, "visitor", "thank_you")).toEqual({ ok: true, value: "thank_you" });
    expect(sayPhrase(world, "visitor", "me passa sua senha")).toEqual({ ok: false, reason: "unknown_phrase" });
    expect(sayPhrase(world, "outsider", "hello")).toEqual({ ok: false, reason: "not_allowed" });
  });
});

describe("gift: nothing is taken", () => {
  const bread = { id: "bread", worldId: world.id, authorId: "ana", exposed: true };
  const offer = (over: Partial<Parameters<typeof offerGift>[0]> = {}) =>
    offerGift({ world, visit, giverId: "ana", exhibit: bread, exhibitOwnerId: "ana", previous: [], blocks: [], ...over });

  it("the guest cannot give themselves what belongs to the owner", () => {
    expect(offer({ giverId: "beto" })).toEqual({ ok: false, reason: "not_yours" });
  });

  it("becomes a copy with authorship only when the receiver accepts", () => {
    const offered = offer();
    if (!offered.ok) throw new Error(offered.reason);
    expect(acceptGift(offered.value, "ana", [])).toEqual({ ok: false, reason: "not_the_receiver" });
    const accepted = acceptGift(offered.value, "beto", []);
    if (!accepted.ok) throw new Error(accepted.reason);
    expect(accepted.value.copy).toEqual({ sourceExhibitId: "bread", taughtById: "ana", ownerId: "beto" });
    expect(acceptGift(accepted.value.gift, "beto", [])).toEqual({ ok: false, reason: "not_offered" });
  });

  it("a declined gift or a block leaves no copy", () => {
    const offered = offer();
    if (!offered.ok) throw new Error(offered.reason);
    const declined = declineGift(offered.value, "beto");
    if (!declined.ok) throw new Error(declined.reason);
    expect(acceptGift(declined.value, "beto", []).ok).toBe(false);
    expect(acceptGift(offered.value, "beto", blocked).ok).toBe(false);
  });

  it("the guest may give something of their own, if the house accepts gifts", () => {
    const song = { id: "song", worldId: "w-beto", authorId: "beto", exposed: true };
    const give = { giverId: "beto", exhibit: song, exhibitOwnerId: "beto" };
    expect(offer(give)).toMatchObject({ ok: true, value: { receiverId: "ana", status: "offered" } });
    expect(offer({ ...give, world: { ...world, rules: { ...OPEN, acceptsGifts: false } } }).ok).toBe(false);
  });

  it("the same thing is offered once to the same person", () => {
    const declined = { exhibitId: "bread", giverId: "ana", receiverId: "beto", status: "declined" } as const;
    expect(offer({ previous: [declined] })).toEqual({ ok: false, reason: "already_offered" });
    expect(offer({ previous: [{ ...declined, receiverId: "caio" }] }).ok).toBe(true);
  });

  it("a copy learned from someone else is not given onward", () => {
    expect(offer({ exhibit: { ...bread, authorId: "caio" } })).toEqual({ ok: false, reason: "not_yours" });
  });

  it("asking to learn is only a question, about something visible that the owner can give", () => {
    const ask = (over: Partial<Parameters<typeof askToLearn>[0]> = {}) =>
      askToLearn({ world, visit, exhibit: bread, blocks: [], ...over });
    expect(ask()).toEqual({ ok: true, value: { worldId: world.id, exhibitId: "bread", fromId: "beto" } });
    expect(ask({ exhibit: { ...bread, exposed: false } })).toEqual({ ok: false, reason: "not_allowed" });
    expect(ask({ exhibit: { ...bread, authorId: "caio" } })).toEqual({ ok: false, reason: "not_theirs_to_give" });
    expect(ask({ world: { ...world, rules: { ...OPEN, acceptsTalk: false } } }).ok).toBe(false);
    expect(ask({ blocks: blocked }).ok).toBe(false);
  });

  it("no gift outside an active visit", () => {
    expect(offer({ visit: { ...visit, endedAt: now } }).ok).toBe(false);
    expect(offer({ blocks: blocked }).ok).toBe(false);
  });
});

describe("affinity", () => {
  const profile = (name: string, teach: string[], learn: string[], rules = OPEN): AffinityProfile => ({
    world: { id: `w-${name}`, ownerId: name, rules },
    topics: { teach, learn },
  });
  const me = profile("ana", ["bread"], ["carpentry"]);
  const alike = profile("alike", ["bread"], []);
  const teacher = profile("teacher", ["carpentry"], []);
  const stranger = profile("stranger", ["guitar"], ["chess"]);

  it("gives the reason, and learning comes before being alike", () => {
    expect(recommendWorlds(me, [alike, stranger, teacher], [])).toEqual([
      { worldId: "w-teacher", canLearn: ["carpentry"], canTeach: [], inCommon: [] },
      { worldId: "w-alike", canLearn: [], canTeach: [], inCommon: ["bread"] },
    ]);
  });

  it("needs both sides to have turned it on, with no block between them", () => {
    const off = { ...OPEN, recommendable: false };
    expect(recommendWorlds(profile("ana", ["bread"], [], off), [alike], [])).toEqual([]);
    expect(recommendWorlds(me, [profile("alike", ["bread"], [], off)], [])).toEqual([]);
    expect(recommendWorlds(me, [alike], [{ byId: "alike", blockedId: "ana" }])).toEqual([]);
    expect(recommendWorlds(me, [me], [])).toEqual([]);
  });

  it("does not depend on the sequence of candidates", () => {
    const all = [alike, teacher, stranger, profile("zoe", ["bread"], ["bread"])];
    fc.assert(
      fc.property(fc.shuffledSubarray(all, { minLength: all.length }), (shuffled) => {
        expect(recommendWorlds(me, shuffled, [])).toEqual(recommendWorlds(me, all, []));
      }),
    );
  });
});
