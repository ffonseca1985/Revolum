"use client";

import { Button, buttonClassName } from "@evolum/ui/button";
import Link from "next/link";
import { useState } from "react";
import { MestreTalk, type MestreLine } from "../lesson/mestre-talk";
import { WorldScene } from "../world/world";

/**
 * Casa da Escuta, bancada (proposta 10, §7.3): a prototype for the moderated test of the first street, outside the
 * game. It creates no Guardião, Tesouro, Folha or progress event, writes nothing on the device and is not linked from
 * the Mapa (CA7 of RF-61: no door without a Day). Consequences, never a score; more than one good path. Draft [V].
 */
type Step = "start" | "asked" | "summary-early" | "suggest-early" | "confirmed" | "case2" | "case2-order" | "case2-split" | "take";

const LINES: Record<Step, MestreLine[]> = {
  start: [
    { text: "Na praça, estão marcando um encontro. Rosa sugere às oito da manhã. Jorge sugere às dez." },
    { text: "Eles ainda não disseram por quê. O que você faz?" },
  ],
  asked: [
    { text: "Rosa explica: entra no trabalho às dez, então precisa terminar até umas nove e meia." },
    { text: "Jorge explica: o primeiro ônibus do bairro dele chega quinze para as nove." },
    { text: "Agora você sabe o que cada um precisa. E agora?" },
  ],
  "summary-early": [
    { text: "Você repetiu os dois horários. Resumir ajuda, mas ainda falta saber por que cada um escolheu o seu." },
    { text: "Quer perguntar primeiro?" },
  ],
  "suggest-early": [
    { text: "Você sugeriu nove horas. Jorge topa. Rosa fica quieta e diz que vai ver: para ela, fica apertado." },
    { text: "Uma necessidade ficou sem ser ouvida. Dá para voltar e perguntar." },
  ],
  confirmed: [
    { text: "Rosa e Jorge confirmam: é isso mesmo. Com as duas necessidades na mesa, eles mesmos propõem das quinze para as nove até as nove e meia." },
    { text: "Você perguntou, ouviu e confirmou. Quer tentar um caso diferente?" },
  ],
  case2: [
    { text: "Outro caso: Ana e Paulo querem usar a mesma mesa do salão, em momentos diferentes da tarde." },
    { text: "Que pergunta ajuda a entender o que cada um precisa?" },
  ],
  "case2-order": [
    { text: "Decidir por quem chegou primeiro resolve rápido, mas ninguém soube para que cada um precisa da mesa." },
    { text: "Quer tentar outra pergunta?" },
  ],
  "case2-split": [
    { text: "Propor dividir pode até dar certo, mas você ainda não sabe se a divisão serve para os dois." },
    { text: "Quer tentar outra pergunta?" },
  ],
  take: [
    { text: "Ana precisa da mesa para costurar por uma hora; Paulo, para uma reunião rápida. Com isso, os dois combinam a ordem." },
    { text: "Para levar: pergunte, ouça e confirme o que entendeu." },
    { text: "Missão: numa conversa tranquila, faça uma pergunta para entender melhor e confirme em uma frase o que ouviu. Sem conversa à vista? Pratique com dois cartões de papel e diga em voz alta o que entendeu." },
  ],
};

export function EscutaBancada() {
  const [step, setStep] = useState<Step>("start");
  const [reading, setReading] = useState(false);
  const go = (next: Step) => () => setStep(next);
  return (
    <WorldScene sky="dawn" current="/learn">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <header className="world-card">
          <span className="world-kicker">Bancada · Casa da Escuta · sem registro</span>
          <h1 className="text-2xl font-semibold">Entenda dois pontos de vista</h1>
        </header>
        <MestreTalk key={step} lines={LINES[step]} label="Casa da Escuta">
          {step === "start" || step === "summary-early" || step === "suggest-early" ? (
            <>
              <Button fullWidth onClick={go("asked")}>
                Perguntar a cada um qual horário consegue, e por quê
              </Button>
              {step === "start" ? (
                <>
                  <Button variant="secondary" fullWidth onClick={go("summary-early")}>
                    Resumir os dois horários e pedir confirmação
                  </Button>
                  <Button variant="secondary" fullWidth onClick={go("suggest-early")}>
                    Sugerir um horário agora
                  </Button>
                </>
              ) : null}
            </>
          ) : step === "asked" ? (
            <Button fullWidth onClick={go("confirmed")}>
              Resumir: Rosa precisa terminar até nove e meia, Jorge só chega quinze para as nove. É isso?
            </Button>
          ) : step === "confirmed" ? (
            <Button fullWidth onClick={go("case2")}>
              Tentar outro caso
            </Button>
          ) : step === "case2" || step === "case2-order" || step === "case2-split" ? (
            <>
              <Button fullWidth onClick={go("take")}>
                Para que cada um precisa da mesa, e por quanto tempo?
              </Button>
              <Button variant="secondary" fullWidth onClick={go("case2-order")}>
                Quem chegou primeiro?
              </Button>
              <Button variant="secondary" fullWidth onClick={go("case2-split")}>
                Vocês não podem dividir?
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" fullWidth onClick={() => setReading((r) => !r)}>
                {reading ? "Fechar a leitura" : "Ler o que diz a tradição judaica"}
              </Button>
              {reading ? (
                <p className="rounded-2xl bg-[#f6f1ff] p-3 text-lg">
                  “Quem é sábio? Quem aprende com todas as pessoas.” <span className="text-sm font-semibold">Ben Zomá, Pirkei Avot 4:1</span>
                </p>
              ) : null}
              <Link href="/learn" className={buttonClassName("primary", true)}>
                Voltar à praça
              </Link>
              <Button variant="secondary" fullWidth onClick={go("start")}>
                Recomeçar a bancada
              </Button>
            </>
          )}
        </MestreTalk>
      </div>
    </WorldScene>
  );
}
