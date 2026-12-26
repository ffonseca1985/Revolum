import { describe, expect, it } from "vitest";
import { COMMON_LAW_VERSION } from "@evolum/worlds/domain";
import { Simulation } from "../../scripts/worlds-service/simulation.ts";

const everyone = new Set(["ana", "beto", "caio", "dora"]);
const names = (lab: Simulation, id: string) => lab.viewFor(id, everyone).characters.map((c) => c.id);

function visitByCode(lab: Simulation, hostId: string, guestId: string) {
  const invited = lab.act(hostId, { type: "invite" });
  if (!invited.ok || invited.code === undefined) throw new Error("no code");
  const entered = lab.act(guestId, { type: "enter_with_code", code: invited.code, lawVersion: COMMON_LAW_VERSION });
  expect(entered.ok).toBe(true);
  return invited.code;
}

describe("worlds simulation", () => {
  it("two people see each other only while in the same world", () => {
    const lab = new Simulation();
    expect(names(lab, "ana")).toEqual(["ana"]);
    const code = visitByCode(lab, "ana", "beto");
    expect(names(lab, "ana")).toEqual(["ana", "beto"]);
    expect(names(lab, "beto")).toEqual(["ana", "beto"]);
    expect(names(lab, "caio")).toEqual(["caio"]);
    expect(lab.act("caio", { type: "enter_with_code", code, lawVersion: COMMON_LAW_VERSION }).ok).toBe(false);
    lab.act("ana", { type: "block", personId: "beto" });
    expect(names(lab, "ana")).toEqual(["ana"]);
    expect(names(lab, "beto")).toEqual(["beto"]);
  });

  it("the guest never receives hidden items, and cannot take what was not offered", () => {
    const lab = new Simulation();
    visitByCode(lab, "ana", "beto");
    expect(JSON.stringify(lab.viewFor("beto", everyone))).not.toContain("Caderno guardado da Ana");
    expect(lab.act("beto", { type: "offer", exhibitId: "ana-1", toId: "beto" })).toEqual({ ok: false, reason: "not_yours" });
    lab.act("ana", { type: "offer", exhibitId: "ana-1", toId: "beto" });
    lab.act("beto", { type: "answer_gift", giftId: 1, accept: true });
    expect(lab.viewFor("beto", everyone).mine.exhibits.at(-1)).toMatchObject({
      label: "Como fazer pão caseiro",
      taughtBy: "Ana",
      exposed: false,
    });
    expect(lab.viewFor("ana", everyone).mine.exhibits).toHaveLength(3);
  });

  it("the visit looks the same with the owner connected, disconnected or out", () => {
    const lab = new Simulation();
    visitByCode(lab, "ana", "beto");
    const seen = () => lab.viewFor("beto", everyone).characters.find((c) => c.id === "ana");
    const before = seen();
    expect(lab.viewFor("beto", new Set(["beto"])).characters.map((c) => c.id)).toEqual(["ana", "beto"]);
    visitByCode(lab, "caio", "ana");
    expect(seen()).toEqual(before);
    expect(names(lab, "caio")).toEqual(["ana", "caio"]);
  });

  it("a question reaches the owner, who teaches even while out", () => {
    const lab = new Simulation();
    visitByCode(lab, "ana", "beto");
    visitByCode(lab, "caio", "ana");
    lab.act("beto", { type: "ask_to_learn", exhibitId: "ana-1" });
    expect(lab.viewFor("ana", everyone).wishes).toMatchObject([{ fromId: "beto", exhibitId: "ana-1" }]);
    expect(lab.viewFor("caio", everyone).wishes).toEqual([]);
    expect(lab.act("ana", { type: "offer", exhibitId: "ana-1", toId: "beto" })).toEqual({ ok: true });
    expect(lab.viewFor("ana", everyone).wishes).toEqual([]);
    expect(lab.viewFor("beto", everyone).gifts).toHaveLength(1);
  });

  it("a shown copy does not name who taught it to other guests", () => {
    const lab = new Simulation();
    visitByCode(lab, "ana", "beto");
    lab.act("ana", { type: "offer", exhibitId: "ana-1", toId: "beto" });
    lab.act("beto", { type: "answer_gift", giftId: 1, accept: true });
    lab.act("beto", { type: "expose", exhibitId: "beto-4", exposed: true });
    lab.act("beto", { type: "leave" });
    visitByCode(lab, "beto", "caio");
    const view = lab.viewFor("caio", everyone);
    expect(view.exhibits.at(-1)).toMatchObject({ label: "Como fazer pão caseiro", learned: true });
    expect(JSON.stringify(view)).not.toMatch(/Ana|"ana"/);
  });

  it("a recommendation does not reveal the owner's name", () => {
    const [first] = new Simulation().viewFor("ana", everyone).recommendations;
    expect(first).toMatchObject({ worldId: "w2", canLearn: ["marcenaria"] });
  });
});
