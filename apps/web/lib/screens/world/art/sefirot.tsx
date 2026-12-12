/**
 * As dez Sefirot na Árvore (decisão do fundador de 12/12/2026, F-03a, que emenda F-03, RN-85 e RN-94: "o app é
 * judaico-cristão; as Sefirot ficam explícitas na Árvore").
 *
 * What stays from the council (F-03, RN-88, d1 cabalista): the Sefirot are the same for everyone and always whole,
 * from the first day. They are not earned, scored, lit by progress or lost (I5, I6): only the person's branches grow
 * around them. No "sua Sefirá", no energy, no Divine Name, no Hebrew script on screen (RN-88, RN-90). Layout: the
 * classic three pillars with the 22 paths; Da'at is not drawn (ten, not eleven). The texts wait for the Revisor judeu
 * (F-10, Veto `jewish`) before release.
 */
import { f0 } from "./rng";

export interface Sefira {
  readonly id: string;
  readonly name: string;
  readonly meaning: string;
  readonly x: number;
  readonly y: number;
  /** What the tradition says, in one plain sentence (draft until the Revisor judeu, F-10). */
  readonly about: string;
  /** How the game touches the same theme. A theme, never a score: nothing here lights or grows by it (F-03a). */
  readonly game: string;
  /** A teaching of the sages to carry (Pirkei Avot, the Mishnah's "Ética dos Pais"; our translation, F-10 review). */
  readonly teaching: string;
  readonly source: string;
}

export const SEFIROT: readonly Sefira[] = [
  { id: "keter", name: "Keter", meaning: "Coroa", x: 260, y: 62, about: "A vontade mais alta, o ponto de partida que vem antes de qualquer pensamento.", game: "A decisão de cuidar da própria vida, que vem antes de qualquer lição.", teaching: "Se eu não for por mim, quem será por mim? E se eu for só por mim, quem sou eu? E se não agora, quando?", source: "Hillel, Pirkei Avot 1:14" },
  { id: "chochmah", name: "Chochmah", meaning: "Sabedoria", x: 365, y: 118, about: "O lampejo: a ideia que chega inteira, de uma vez.", game: "O momento numa parada em que você entende a situação de repente.", teaching: "Quem é sábio? Quem aprende com todas as pessoas.", source: "Ben Zomá, Pirkei Avot 4:1" },
  { id: "binah", name: "Binah", meaning: "Entendimento", x: 155, y: 118, about: "O entendimento que desenvolve a ideia, parte por parte, com calma.", game: "O sábio que explica de novo, as dicas e o pensar passo a passo de Mente e números.", teaching: "Não diga: quando eu tiver tempo, vou estudar. Talvez você não tenha tempo.", source: "Hillel, Pirkei Avot 2:4" },
  { id: "chesed", name: "Chesed", meaning: "Bondade", x: 365, y: 208, about: "A bondade que dá com generosidade.", game: "O cuidado com as pessoas nas situações de Emoções e comunicação.", teaching: "O mundo se sustenta sobre três coisas: a Torá, o serviço e os atos de bondade.", source: "Shimon, o Justo, Pirkei Avot 1:2" },
  { id: "gevurah", name: "Gevurah", meaning: "Rigor", x: 155, y: 208, about: "O rigor: o limite, a disciplina, saber dizer não.", game: "Reconhecer um golpe, dizer não e proteger o seu dinheiro em Dinheiro e proteção.", teaching: "Quem é forte? Quem domina o próprio impulso.", source: "Ben Zomá, Pirkei Avot 4:1" },
  { id: "tiferet", name: "Tiferet", meaning: "Beleza", x: 260, y: 246, about: "A beleza do equilíbrio entre dar e pôr limite; também é ligada à verdade.", game: "Escolher como agir pesando os dois lados, como na fase Escolher como agir.", teaching: "Sobre três coisas o mundo se mantém: a justiça, a verdade e a paz.", source: "Rabban Shimon ben Gamliel, Pirkei Avot 1:18" },
  { id: "netzach", name: "Netzach", meaning: "Constância", x: 365, y: 298, about: "A constância: seguir adiante, persistir.", game: "Voltar no seu ritmo, sem sequência para quebrar: nada do que cresceu se perde.", teaching: "Não cabe a você terminar a obra, mas você também não está livre para desistir dela.", source: "Rabi Tarfon, Pirkei Avot 2:16" },
  { id: "hod", name: "Hod", meaning: "Esplendor", x: 155, y: 298, about: "O esplendor de reconhecer e agradecer, com humildade.", game: "Praticar de novo o que já aprendeu e reconhecer o que você já sabe.", teaching: "Quem é rico? Quem se alegra com a sua parte.", source: "Ben Zomá, Pirkei Avot 4:1" },
  { id: "yesod", name: "Yesod", meaning: "Fundamento", x: 260, y: 346, about: "O fundamento que liga e transmite; as relações.", game: "Levar para fora da tela: a Missão do dia e a conversa com alguém.", teaching: "Arranje para você um mestre e conquiste para você um companheiro.", source: "Yehoshua ben Perachia, Pirkei Avot 1:6" },
  { id: "malchut", name: "Malchut", meaning: "Reino", x: 260, y: 440, about: "O reino: onde tudo se realiza, no mundo concreto do dia a dia.", game: "A sua vida real, onde as ferramentas do Caderno são usadas.", teaching: "O principal não é o estudo, mas a ação.", source: "Shimon ben Gamliel, Pirkei Avot 1:17" },
];

const PATHS: readonly [string, string][] = [
  ["keter", "chochmah"], ["keter", "binah"], ["keter", "tiferet"], ["chochmah", "binah"], ["chochmah", "tiferet"],
  ["chochmah", "chesed"], ["binah", "tiferet"], ["binah", "gevurah"], ["chesed", "gevurah"], ["chesed", "tiferet"],
  ["chesed", "netzach"], ["gevurah", "tiferet"], ["gevurah", "hod"], ["tiferet", "netzach"], ["tiferet", "yesod"],
  ["tiferet", "hod"], ["netzach", "hod"], ["netzach", "yesod"], ["netzach", "malchut"], ["hod", "yesod"],
  ["hod", "malchut"], ["yesod", "malchut"],
];

/**
 * Where the person's branches grow (F-03a): toward the six side lights, in a fixed order, so the tree reaches for them
 * as it grows. A Galho takes the first free place in the order it appeared, so a new one never moves the old (I3).
 */
export const LIMB_TARGETS: readonly (readonly [number, number])[] = ["chesed", "gevurah", "netzach", "hod", "chochmah", "binah"].map((key) => {
  const s = SEFIROT.find((x) => x.id === key)!;
  return [s.x, s.y] as const;
});

const at = (id: string) => SEFIROT.find((s) => s.id === id)!;

/** Drawn inside TreeReal's SVG, over the foliage. `named` writes each name and meaning beside its sphere. */
export function SefirotLayer({ named, id }: { named: boolean; id: string }) {
  return (
    <g className="world-sefirot">
      <defs>
        <radialGradient id={`${id}-sef`} cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset=".55" stopColor="#f6d98a" />
          <stop offset="1" stopColor="#c99a3a" />
        </radialGradient>
      </defs>
      {PATHS.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} stroke="#fff4cf" strokeWidth="2.2" strokeOpacity=".55" strokeLinecap="round" />
      ))}
      {SEFIROT.map((s) => (
        <g key={s.id}>
          <circle cx={s.x} cy={s.y} r="26" fill="#fff1c2" opacity=".28" />
          <circle cx={s.x} cy={s.y} r="15" fill={`url(#${id}-sef)`} stroke="#8a6420" strokeWidth="1.4" />
          {named ? (
            <g className="world-sefirot__label">
              <text x={s.x} y={f0(s.y + 31)} textAnchor="middle" className="world-sefirot__name">{s.name}</text>
              <text x={s.x} y={f0(s.y + 44)} textAnchor="middle" className="world-sefirot__meaning">{s.meaning}</text>
            </g>
          ) : null}
        </g>
      ))}
    </g>
  );
}
