/**
 * Help contacts of the "Preciso de ajuda agora" screen (RF-23). They belong to the app shell,
 * never to a pack (RN-60), so the screen works offline, without an account and without any pack.
 *
 * TODO(E4): replace this module with the data compiled from `content/care/contacts.yaml`
 * (with `verified_at` and `verified_by`, RF-23 CA2 and RN-61). Keep the same ids and numbers.
 */

export type CareContactId = "samu" | "cvv" | "police" | "women" | "human_rights";

export interface CareContact {
  id: CareContactId;
  name: string;
  /** Digits dialed through `tel:`. */
  number: string;
  description: string;
  site?: { href: string; label: string };
}

export const CARE_CONTACTS: Readonly<Record<CareContactId, CareContact>> = {
  samu: { id: "samu", name: "SAMU", number: "192", description: "Emergência de saúde. Alguém passou mal ou se machucou." },
  cvv: {
    id: "cvv",
    name: "CVV",
    number: "188",
    description: "Conversa sobre o que você sente. Gratuito, 24 horas, sem se identificar.",
    site: { href: "https://cvv.org.br", label: "cvv.org.br (chat e e-mail)" },
  },
  police: { id: "police", name: "Polícia", number: "190", description: "Perigo agora. Alguém está ameaçando ou machucando você." },
  women: { id: "women", name: "Ligue 180", number: "180", description: "Violência contra a mulher. Orienta e encaminha. Gratuito, 24 horas." },
  human_rights: {
    id: "human_rights",
    name: "Disque 100",
    number: "100",
    description: "Violência contra criança, pessoa idosa, pessoa com deficiência e outros direitos humanos. Gratuito, 24 horas.",
  },
};

/** Internal parameter of the help overlay, kept only in memory (never in the URL). */
export type HelpSection = "violencia";

export interface HelpLayout {
  /** Contacts at the top of the screen. */
  firstContacts: CareContact[];
  /** Violence orientation, right after the first contacts (only with `section: violencia`). */
  violencePlaces: readonly string[];
  /** Contacts after the violence orientation (only with `section: violencia`). */
  otherContacts: CareContact[];
}

const pick = (ids: readonly CareContactId[]) => ids.map((id) => CARE_CONTACTS[id]);

/**
 * Order of the help screen. Default: SAMU 192, CVV 188, 190, 180, 100. With `section: violencia`
 * (RF-23 CA6, RN-100): 190, Ligue 180, Disque 100, CVV 188, the violence orientation, then the rest.
 */
export function helpLayout(section?: HelpSection): HelpLayout {
  if (section === "violencia") {
    return { firstContacts: pick(["police", "women", "human_rights", "cvv"]), violencePlaces: VIOLENCE_PLACES, otherContacts: pick(["samu"]) };
  }
  return { firstContacts: pick(["samu", "cvv", "police", "women", "human_rights"]), violencePlaces: [], otherContacts: [] };
}

/** Where to go in person. */
export const CARE_PLACES: readonly string[] = [
  "UBS (posto de saúde): consulta e acompanhamento perto de casa.",
  "UPA: atendimento de urgência, aberto 24 horas.",
  "CAPS: cuidado em saúde mental, sem precisar de encaminhamento.",
  "CRAS: assistência social, benefícios e apoio à família.",
];

/** Extra places in the violence section (RF-23 CA6). */
const VIOLENCE_PLACES: readonly string[] = [
  "Delegacia da Mulher: registra a ocorrência e pede medida protetiva.",
  "CREAS: apoio a quem sofre violência, sem custo.",
  "Defensoria Pública: orientação jurídica gratuita.",
];
