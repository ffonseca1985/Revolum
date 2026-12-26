/** In-memory simulation of several people. Every permission comes from @evolum/worlds/domain; this file only keeps state. */
import { createHash, randomBytes } from "node:crypto";
import {
  acceptGift,
  answerRequest,
  askToLearn,
  can,
  changeHouseRules,
  declineGift,
  endVisit,
  offerGift,
  recommendWorlds,
  requestVisit,
  roleIn,
  sayPhrase,
  startVisit,
  unblock,
  visibleExhibits,
  type Block,
  type Entry,
  type Exhibit,
  type Gift,
  type HouseRules,
  type Invitation,
  type MarkedTopics,
  type Role,
  type Visit,
  type VisitRequest,
  type Wish,
  type World,
} from "@evolum/worlds/domain";

interface SimulatedExhibit extends Exhibit {
  readonly label: string;
  readonly steps: readonly string[];
}

/** Point on the unit sphere, the same frame as `Vec3` in the planet of apps/web. */
export type Spot = readonly [x: number, y: number, z: number];

interface Person {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  readonly topics: MarkedTopics;
  world: World;
  exhibits: SimulatedExhibit[];
  /** World where the character is standing now. */
  place: string;
  at: Spot;
  /** Where the character stands at home while the owner is out: a world keeps receiving with its owner away. */
  homeSpot: Spot;
  phrase: string | null;
  phraseAt: number;
  requestsToday: number;
}

export type WorldsAction =
  | { readonly type: "move"; readonly at: Spot }
  | { readonly type: "rules"; readonly rules: HouseRules }
  | { readonly type: "expose"; readonly exhibitId: string; readonly exposed: boolean }
  | { readonly type: "invite" }
  | { readonly type: "enter_with_code"; readonly code: string; readonly lawVersion: number | null }
  | { readonly type: "ask"; readonly worldId: string }
  | { readonly type: "answer"; readonly requesterId: string; readonly accept: boolean }
  | { readonly type: "enter_approved"; readonly worldId: string; readonly lawVersion: number | null }
  | { readonly type: "leave" }
  | { readonly type: "end_visit"; readonly visitorId: string }
  | { readonly type: "say"; readonly phrase: string }
  | { readonly type: "offer"; readonly exhibitId: string; readonly toId: string }
  | { readonly type: "answer_gift"; readonly giftId: number; readonly accept: boolean }
  | { readonly type: "ask_to_learn"; readonly exhibitId: string }
  | { readonly type: "dismiss_wish"; readonly exhibitId: string; readonly fromId: string }
  | { readonly type: "block"; readonly personId: string }
  | { readonly type: "unblock"; readonly personId: string }
  | { readonly type: "report" };

export type WorldsReply = { readonly ok: true; readonly code?: string } | { readonly ok: false; readonly reason: string };

const OPEN: HouseRules = { open: true, recommendable: true, acceptsGifts: true, acceptsTalk: true };
const DAY_MS = 24 * 60 * 60 * 1000;
const DONE: WorldsReply = { ok: true };
const hash = (code: string) => createHash("sha256").update(code).digest("hex");
const RAD = Math.PI / 180;
/** `side` degrees to the side of where the walker starts on the planet (latitude 55). */
const spotAt = (side: number): Spot => [
  Math.cos(55 * RAD) * Math.sin(side * RAD),
  Math.sin(55 * RAD),
  Math.cos(55 * RAD) * Math.cos(side * RAD),
];
const HOME_SPOT = spotAt(0);
const GUEST_SPOTS = [-14, 14, -28, 28].map(spotAt);
const distance = (a: Spot, b: Spot) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Puts the point back on the sphere; null when it is not a usable point. */
function onSphere(at: unknown): Spot | null {
  if (!Array.isArray(at) || at.length !== 3 || !at.every((n) => typeof n === "number" && Number.isFinite(n))) return null;
  const [x, y, z] = at as [number, number, number];
  const size = Math.hypot(x, y, z);
  return size > 0.001 && Number.isFinite(size) ? [x / size, y / size, z / size] : null;
}

/** Fictional people. Real worlds start closed; here they start open so that it is quick to try. */
function seed(): Person[] {
  const person = (
    n: number,
    id: string,
    name: string,
    color: string,
    topics: MarkedTopics,
    items: readonly [label: string, exposed: boolean, steps: readonly string[]][],
  ): Person => ({
    id,
    name,
    color,
    topics,
    // Opaque id: a recommendation must not reveal whose world it is.
    world: { id: `w${n}`, ownerId: id, rules: OPEN },
    exhibits: items.map(([label, exposed, steps], i) => ({
      id: `${id}-${i + 1}`,
      worldId: `w${n}`,
      authorId: id,
      label,
      steps,
      exposed,
    })),
    place: `w${n}`,
    at: HOME_SPOT,
    homeSpot: HOME_SPOT,
    phrase: null,
    phraseAt: 0,
    requestsToday: 0,
  });
  return [
    person(1, "ana", "Ana", "#ffb454", { teach: ["pão caseiro"], learn: ["marcenaria"] }, [
      ["Como fazer pão caseiro", true, ["Misture farinha, água, fermento e sal.", "Sove até a massa ficar lisa.", "Deixe crescer até dobrar de tamanho.", "Asse até a casca ficar dourada."]],
      ["Conferir a conta de luz", true, ["Ache a leitura deste mês e a do mês passado.", "Subtraia uma da outra: é o seu consumo.", "Compare com os números do relógio de luz."]],
      ["Caderno guardado da Ana", false, ["Só a Ana lê isto."]],
    ]),
    person(2, "beto", "Beto", "#5ad1ff", { teach: ["marcenaria"], learn: ["violão"] }, [
      ["Consertar uma cadeira", true, ["Ache a junta que está solta.", "Tire a cola velha e passe cola nova.", "Prenda bem e espere secar antes de sentar."]],
      ["Medir sem errar", true, ["Meça duas vezes, corte uma.", "Marque com um traço fino.", "Corte do lado de fora do traço."]],
      ["Rascunho guardado do Beto", false, ["Só o Beto lê isto."]],
    ]),
    person(3, "caio", "Caio", "#b18cff", { teach: ["violão"], learn: ["pão caseiro"] }, [
      ["Três acordes para começar", true, ["Aprenda o sol, o dó e o ré.", "Troque de um para o outro bem devagar.", "Só depois junte o ritmo."]],
      ["Afinar de ouvido", true, ["Escolha uma corda como referência.", "Toque a mesma nota na corda vizinha.", "Ajuste até os dois sons virarem um."]],
    ]),
    person(4, "dora", "Dora", "#7df0a8", { teach: ["horta"], learn: ["marcenaria"] }, [
      ["Horta em garrafa", true, ["Corte a garrafa e fure o fundo.", "Ponha terra e a muda.", "Deixe na luz e regue quando a terra secar."]],
      ["Guardar sementes", true, ["Seque bem as sementes na sombra.", "Guarde em pote fechado.", "Escreva o nome e a data."]],
    ]),
  ];
}

export class Simulation {
  readonly #people = new Map(seed().map((p) => [p.id, p]));
  readonly #invitations = new Map<string, Invitation>();
  #requests: VisitRequest[] = [];
  #visits: Visit[] = [];
  #blocks: readonly Block[] = [];
  #wishes: Wish[] = [];
  readonly #gifts = new Map<number, Gift>();
  #reports = 0;

  people() {
    return [...this.#people.values()].map(({ id, name, color }) => ({ id, name, color }));
  }

  #person(id: string): Person {
    const found = this.#people.get(id);
    if (!found) throw new Error("unknown person");
    return found;
  }

  #hostOf(worldId: string): Person | undefined {
    return [...this.#people.values()].find((p) => p.world.id === worldId);
  }

  #visitOf(personId: string, worldId: string): Visit | null {
    return this.#visits.find((v) => v.visitorId === personId && v.worldId === worldId && v.endedAt === null) ?? null;
  }

  #roleOf(person: Person, world: World): Role {
    return roleIn(world, person.id, this.#visitOf(person.id, world.id), this.#blocks);
  }

  #goHome(person: Person) {
    if (person.place === person.world.id) return;
    person.place = person.world.id;
    person.at = person.homeSpot;
    person.phrase = null;
  }

  #end(world: World, visit: Visit, actorId: string): WorldsReply {
    const ended = endVisit(world, visit, actorId, new Date());
    if (!ended.ok) return ended;
    this.#visits = this.#visits.map((v) => (v === visit ? ended.value : v));
    return DONE;
  }

  /** After every action: whoever lost the right to be in a world goes home, and that visit ends. */
  #settle() {
    for (const visit of this.#visits.filter((v) => v.endedAt === null)) {
      const host = this.#hostOf(visit.worldId);
      const visitor = this.#person(visit.visitorId);
      if (!host) continue;
      if (this.#roleOf(visitor, host.world) !== "visitor") this.#end(host.world, visit, visitor.id);
    }
    // A question lasts as long as the visit.
    this.#wishes = this.#wishes.filter((w) => this.#visitOf(w.fromId, w.worldId) !== null);
    for (const person of this.#people.values()) {
      const host = this.#hostOf(person.place);
      if (!host || this.#roleOf(person, host.world) === "outsider") this.#goHome(person);
    }
  }

  #enter(person: Person, host: Person, entry: Entry, lawVersion: number | null): WorldsReply {
    const started = startVisit({
      world: host.world,
      visitorId: person.id,
      entry,
      acceptedLawVersion: lawVersion,
      blocks: this.#blocks,
      now: new Date(),
    });
    if (!started.ok) return started;
    const previous = this.#hostOf(person.place);
    const old = previous ? this.#visitOf(person.id, previous.world.id) : null;
    if (previous && old) this.#end(previous.world, old, person.id);
    this.#visits.push(started.value);
    if (person.place === person.world.id) person.homeSpot = person.at;
    const guests = [...this.#people.values()].filter((p) => p !== host && p !== person && p.place === host.world.id);
    person.place = host.world.id;
    person.at = GUEST_SPOTS.find((spot) => guests.every((g) => distance(g.at, spot) > 0.1)) ?? HOME_SPOT;
    person.phrase = null;
    return DONE;
  }

  act(actorId: string, action: WorldsAction): WorldsReply {
    const reply = this.#apply(this.#person(actorId), action);
    this.#settle();
    return reply;
  }

  #apply(me: Person, action: WorldsAction): WorldsReply {
    const here = this.#hostOf(me.place) ?? me;
    switch (action.type) {
      case "move": {
        const at = onSphere(action.at);
        if (!at) return { ok: false, reason: "bad_request" };
        me.at = at;
        return DONE;
      }
      case "rules": {
        const { open, recommendable, acceptsGifts, acceptsTalk } = action.rules;
        const changed = changeHouseRules(me.world, me.id, {
          open: open === true,
          recommendable: recommendable === true,
          acceptsGifts: acceptsGifts === true,
          acceptsTalk: acceptsTalk === true,
        });
        if (!changed.ok) return changed;
        me.world = changed.value;
        return DONE;
      }
      case "expose":
        me.exhibits = me.exhibits.map((e) =>
          e.id === action.exhibitId ? { ...e, exposed: action.exposed === true } : e,
        );
        return DONE;
      case "invite": {
        const code = randomBytes(4).toString("hex").toUpperCase();
        this.#invitations.set(hash(code), {
          worldId: me.world.id,
          expiresAt: new Date(Date.now() + DAY_MS),
          usedById: null,
          revoked: false,
        });
        return { ok: true, code };
      }
      case "enter_with_code": {
        const key = hash(String(action.code).trim().toUpperCase());
        const invitation = this.#invitations.get(key);
        const host = invitation && this.#hostOf(invitation.worldId);
        if (!invitation || !host) return { ok: false, reason: "entry_invalid" };
        const entered = this.#enter(me, host, { type: "invitation", invitation }, action.lawVersion);
        if (entered.ok) this.#invitations.set(key, { ...invitation, usedById: me.id });
        return entered;
      }
      case "ask": {
        const host = this.#hostOf(action.worldId);
        if (!host) return { ok: false, reason: "world_closed" };
        const asked = requestVisit({
          world: host.world,
          requesterId: me.id,
          requestsToday: me.requestsToday,
          previous: this.#requests,
          blocks: this.#blocks,
        });
        if (!asked.ok) return asked;
        me.requestsToday += 1;
        this.#requests.push(asked.value);
        return DONE;
      }
      case "answer": {
        const request = this.#requests.find(
          (r) => r.worldId === me.world.id && r.requesterId === action.requesterId && r.status === "pending",
        );
        if (!request) return { ok: false, reason: "already_answered" };
        const answered = answerRequest(me.world, request, me.id, action.accept === true);
        if (!answered.ok) return answered;
        this.#requests = this.#requests.map((r) => (r === request ? answered.value : r));
        return DONE;
      }
      case "enter_approved": {
        const host = this.#hostOf(action.worldId);
        const request = this.#requests.find(
          (r) => r.worldId === action.worldId && r.requesterId === me.id && r.status === "approved",
        );
        if (!host || !request) return { ok: false, reason: "entry_invalid" };
        const entered = this.#enter(me, host, { type: "request", request }, action.lawVersion);
        // One approval, one visit.
        if (entered.ok) this.#requests = this.#requests.filter((r) => r !== request);
        return entered;
      }
      case "leave": {
        const visit = this.#visitOf(me.id, here.world.id);
        if (visit) this.#end(here.world, visit, me.id);
        this.#goHome(me);
        return DONE;
      }
      case "end_visit": {
        const visit = this.#visitOf(action.visitorId, me.world.id);
        return visit ? this.#end(me.world, visit, me.id) : { ok: false, reason: "not_in_the_visit" };
      }
      case "say": {
        const said = sayPhrase(here.world, this.#roleOf(me, here.world), action.phrase);
        if (!said.ok) return said;
        me.phrase = said.value;
        me.phraseAt = Date.now();
        return DONE;
      }
      case "offer": {
        const exhibit = [...this.#people.values()].flatMap((p) => p.exhibits).find((e) => e.id === action.exhibitId);
        // From home, or answering a question about one's own world while out.
        const atMine = this.#visitOf(action.toId, me.world.id);
        const world = atMine ? me.world : here.world;
        const visit = atMine ?? this.#visitOf(me.id, here.world.id);
        if (!exhibit || !visit) return { ok: false, reason: "not_allowed" };
        const offered = offerGift({
          world,
          visit,
          giverId: me.id,
          exhibit,
          exhibitOwnerId: this.#hostOf(exhibit.worldId)?.id ?? "",
          previous: [...this.#gifts.values()],
          blocks: this.#blocks,
        });
        if (!offered.ok) return offered;
        this.#gifts.set(this.#gifts.size + 1, offered.value);
        this.#dropWish(exhibit.id, offered.value.receiverId);
        return DONE;
      }
      case "ask_to_learn": {
        const visit = this.#visitOf(me.id, here.world.id);
        const exhibit = here.exhibits.find((e) => e.id === action.exhibitId);
        if (!visit || !exhibit) return { ok: false, reason: "not_allowed" };
        const asked = askToLearn({ world: here.world, visit, exhibit, blocks: this.#blocks });
        if (!asked.ok) return asked;
        this.#dropWish(exhibit.id, me.id);
        this.#wishes.push(asked.value);
        return DONE;
      }
      case "dismiss_wish":
        if (me.exhibits.some((e) => e.id === action.exhibitId)) this.#dropWish(action.exhibitId, action.fromId);
        return DONE;
      case "answer_gift": {
        const gift = this.#gifts.get(action.giftId);
        if (!gift) return { ok: false, reason: "not_offered" };
        if (action.accept !== true) {
          const declined = declineGift(gift, me.id);
          if (!declined.ok) return declined;
          this.#gifts.set(action.giftId, declined.value);
          return DONE;
        }
        const accepted = acceptGift(gift, me.id, this.#blocks);
        if (!accepted.ok) return accepted;
        this.#gifts.set(action.giftId, accepted.value.gift);
        const { copy } = accepted.value;
        const giver = this.#person(copy.taughtById);
        const source = giver.exhibits.find((e) => e.id === copy.sourceExhibitId);
        if (!source) return { ok: false, reason: "not_offered" };
        // The copy joins the receiver's world, hidden until they choose to show it.
        me.exhibits.push({
          ...source,
          id: `${me.id}-${me.exhibits.length + 1}`,
          worldId: me.world.id,
          authorId: copy.taughtById,
          exposed: false,
        });
        return DONE;
      }
      case "block":
        if (action.personId === me.id || !this.#people.has(action.personId)) {
          return { ok: false, reason: "not_allowed" };
        }
        this.#blocks = [...unblock(this.#blocks, me.id, action.personId), { byId: me.id, blockedId: action.personId }];
        return DONE;
      case "unblock":
        this.#blocks = unblock(this.#blocks, me.id, action.personId);
        return DONE;
      case "report":
        this.#reports += 1;
        console.log(`[worlds:service] denúncias recebidas: ${this.#reports}`);
        return DONE;
      default:
        return { ok: false, reason: "unknown_action" };
    }
  }

  #dropWish(exhibitId: string, fromId: string) {
    this.#wishes = this.#wishes.filter((w) => !(w.exhibitId === exhibitId && w.fromId === fromId));
  }

  /**
   * What one person may see. The owner's character is always at home, whether or not the owner is there, so a visit
   * never reveals who has the app open. A guest is drawn only while connected.
   */
  viewFor(personId: string, connected: ReadonlySet<string>) {
    const me = this.#person(personId);
    const here = this.#hostOf(me.place) ?? me;
    const role = this.#roleOf(me, here.world);
    const nameOf = (id: string) => this.#person(id).name;
    const worldName = (id: string) => `Mundo de ${this.#hostOf(id)?.name ?? ""}`;
    return {
      me: { id: me.id, name: me.name },
      role,
      place: { worldId: here.world.id, name: worldName(here.world.id), hostId: here.id, color: here.color },
      may: { talk: can("say_phrase", role, here.world.rules), gift: can("offer_gift", role, here.world.rules) },
      characters: [...this.#people.values()]
        .filter((p) => p.id === here.id || (p.place === here.world.id && connected.has(p.id)))
        .map((p) => {
          const { id, name, color, phraseAt } = p;
          const isIn = p.place === here.world.id;
          return { id, name, color, at: isIn ? p.at : p.homeSpot, phrase: isIn ? p.phrase : null, phraseAt };
        }),
      exhibits: visibleExhibits(here.world, role, here.exhibits).map((e) => ({
        id: e.id,
        label: e.label,
        steps: e.steps,
        exposed: e.exposed,
        // Guests learn that it came from someone else, not from whom: that person did not agree to be named here.
        learned: e.authorId !== here.id,
        asked: this.#wishes.some((w) => w.exhibitId === e.id && w.fromId === me.id),
      })),
      mine: {
        rules: me.world.rules,
        exhibits: me.exhibits.map(({ id, label, steps, exposed, authorId }) => ({
          id,
          label,
          steps,
          exposed,
          taughtBy: authorId === me.id ? null : nameOf(authorId),
        })),
        blocked: this.#blocks.filter((b) => b.byId === me.id).map((b) => ({ id: b.blockedId, name: nameOf(b.blockedId) })),
      },
      wishes: this.#wishes
        .filter((w) => w.worldId === me.world.id)
        .map((w) => ({
          fromId: w.fromId,
          name: nameOf(w.fromId),
          exhibitId: w.exhibitId,
          label: me.exhibits.find((e) => e.id === w.exhibitId)?.label ?? "",
        })),
      requests: this.#requests
        .filter((r) => r.worldId === me.world.id && r.status === "pending")
        .map((r) => ({ requesterId: r.requesterId, name: nameOf(r.requesterId) })),
      approved: this.#requests
        .filter((r) => r.requesterId === me.id && r.status === "approved")
        .map((r) => ({ worldId: r.worldId, name: worldName(r.worldId) })),
      gifts: [...this.#gifts]
        .filter(([, g]) => g.receiverId === me.id && g.status === "offered")
        .map(([id, g]) => ({
          id,
          from: nameOf(g.giverId),
          label: this.#person(g.giverId).exhibits.find((e) => e.id === g.exhibitId)?.label ?? "",
        })),
      // The owner's name stays out of a recommendation (proposal 18, section 2.1).
      recommendations: recommendWorlds(
        { world: me.world, topics: me.topics },
        [...this.#people.values()].map((p) => ({ world: p.world, topics: p.topics })),
        this.#blocks,
      ).map((r) => ({
        ...r,
        asked: this.#requests.some((q) => q.requesterId === me.id && q.worldId === r.worldId && q.status !== "approved"),
      })),
    };
  }
}
