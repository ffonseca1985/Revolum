/**
 * `pnpm content:new-path <code> [opções]` — construtor de mundos (RF-66, Revisão 3.2.1, faixa P4, J11c).
 *
 * Cria `content/paths/<code>.yaml` em rascunho, com o bloco `world` (RN-165), e roda o `content:check`. Ferramenta da
 * equipe: nada é publicado, nenhum texto de fé, Abertura, `arrival`, `destination` ou dito é gerado (I15, CA3), e o
 * bloco nunca leva `landmark` nem `opening_ref` (CA4). Os Dias continuam sendo escritos por pessoas em content/days/.
 *
 * Opções: --title "Nome"  --subject <slug>  --audience adult,teen_13_17  --symbol <slug>  --color #rrggbb
 *         --kind como_eu_penso|quem_eu_me_torno  --days <n>  [--guide <id de content/guides/>]
 * Símbolos do catálogo (RN-138): sprout, triangle-dots, lamparina, speech-bubbles, lupa.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const PATHS = join(ROOT, "content", "paths");
const AGE_BANDS = ["child_6_9", "child_10_12", "teen_13_17", "adult"];
const KINDS = ["como_eu_penso", "quem_eu_me_torno"];
/** RN-111: código de Trilha sem idade nem faixa. RN-141 e RN-156: nomes que não viram mundo. */
const FORBIDDEN_IN_CODE = /\d|crianc|infantil|jovem|teen|kid|child|adult/;
const FORBIDDEN_NAMES = /jardim|esfera|sefir|cabal/i;

function fail(message: string): never {
  console.error(`content:new-path: ${message}`);
  process.exit(1);
}

function option(name: string, fallback?: string): string {
  const i = process.argv.indexOf(`--${name}`);
  const value = i > -1 ? process.argv[i + 1] : fallback;
  if (value === undefined) fail(`falta --${name}`);
  return value;
}

/** RN-138 e RF-66 CA2: matiz entre 0° e 40° com saturação acima de 40% é a faixa reservada à ajuda. */
function reservedColor(hex: string): boolean {
  const channel = (i: number) => parseInt(hex.slice(i, i + 2), 16) / 255;
  const r = channel(1), g = channel(3), b = channel(5);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return false;
  const l = (max + min) / 2, s = d / (1 - Math.abs(2 * l - 1));
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  return h <= 40 && s > 0.4;
}

/** Subjects já usados nas Trilhas existentes (CA2 [V]: content/subjects.yaml ainda não existe). */
function knownSubjects(): Set<string> {
  const out = new Set<string>();
  for (const file of readdirSync(PATHS)) {
    const m = /^subject:\s*([a-z0-9_.-]+)/m.exec(readFileSync(join(PATHS, file), "utf8"));
    if (m?.[1]) out.add(m[1]);
  }
  return out;
}

const code = process.argv[2];
if (!code || code.startsWith("--")) fail("uso: pnpm content:new-path <code> --title ... --subject ... --audience ... --symbol ... --color ... --kind ... --days ...");
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(code)) fail("o código usa só letras minúsculas, números e '-'");
if (FORBIDDEN_IN_CODE.test(code)) fail("o código não leva idade nem faixa etária (RN-111)");
const file = join(PATHS, `${code}.yaml`);
if (existsSync(file)) fail(`content/paths/${code}.yaml já existe`);

const title = option("title");
if (FORBIDDEN_NAMES.test(title) || FORBIDDEN_NAMES.test(code)) fail("esse nome não pode virar mundo (RN-141, RN-156)");
const subject = option("subject");
if (!knownSubjects().has(subject)) fail(`subject desconhecido: ${subject}. Use um de: ${[...knownSubjects()].join(", ")} [V]`);
const audience = option("audience").split(",").map((a) => a.trim());
for (const band of audience) if (!AGE_BANDS.includes(band)) fail(`faixa desconhecida: ${band}`);
const SYMBOLS = ["sprout", "triangle-dots", "lamparina", "speech-bubbles", "lupa"];
const symbol = option("symbol");
if (!SYMBOLS.includes(symbol)) fail(`símbolo fora do catálogo (RN-138): use ${SYMBOLS.join(", ")}`);
const color = option("color").toLowerCase();
if (!/^#[0-9a-f]{6}$/.test(color)) fail("cor em hexadecimal minúsculo, ex.: #2f45a3");
if (reservedColor(color)) fail(`a cor ${color} cai na faixa reservada à ajuda (RN-138): escolha outro matiz`);
const kind = option("kind", "como_eu_penso");
if (!KINDS.includes(kind)) fail(`--kind deve ser ${KINDS.join(" ou ")}`);
const days = Number(option("days", "6"));
if (!Number.isInteger(days) || days < 1 || days > 21) fail("--days entre 1 e 21");
const guideIndex = process.argv.indexOf("--guide");
const guide = guideIndex > -1 ? process.argv[guideIndex + 1] : undefined;
if (guide && !existsSync(join(ROOT, "content", "guides", `${guide}.yaml`))) fail(`Guia não encontrado: content/guides/${guide}.yaml`);
// O Guardião (boss_day) e o Tesouro entram depois, à mão, com o arquivo do Tesouro (RN-115).

const yaml = `# Licença: TBD (F-11).
# RASCUNHO gerado por \`pnpm content:new-path\` (RF-66). Nada aqui é publicado antes de os Dias existirem e serem assinados.
# O construtor não escreve texto: destination e arrival ficam para pessoas, depois de olhar a fonte (I15, RF-66 CA3).
code: ${code}
title: "${title.replace(/"/g, '\\"')}"
subject: ${subject}
audience: [${audience.join(", ")}]
difficulty: 1
symbol: ${symbol}
color: "${color}"
${guide ? `guide: ${guide}\n` : ""}day_count: ${days}
segments:
  - { id: primeiro-trecho, title: "Primeiro trecho", days: [1, ${days}] }
world:
  kind: ${kind}
  # destination: "<capacidade na vida, escrita por pessoa>"   # RN-161
${guide ? `  # arrival:\n  #   - { guide: ${guide}, speech_kind: imagined, text: "<fala de chegada, escrita e revisada>" }   # RN-165\n` : ""}`;

writeFileSync(file, yaml);
console.log(`criado content/paths/${code}.yaml (rascunho)`);
const check = spawnSync(process.execPath, [join(ROOT, "scripts", "content-check.ts")], { stdio: "inherit", cwd: ROOT });
process.exitCode = check.status ?? 1;
