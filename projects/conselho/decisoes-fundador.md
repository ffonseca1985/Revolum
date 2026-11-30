# Decisões do fundador — rodada de 29/11/2026

> Respostas do fundador às decisões [F] da §12.1 de `n-especificacao-implementacao.md`. **Este arquivo prevalece sobre a especificação** até que a Revisão 2 da especificação incorpore estas decisões.

## Regra fundamental

**"O sábio é aquele que aprende com todos."** Inspirada em Pirkei Avot 4:1 (Ben Zoma: "Quem é sábio? Aquele que aprende de todo ser humano"), em harmonia com Provérbios 1:5 e 1 Tessalonicenses 5:21 ("examinai tudo, retende o bem").

Como se aplica:
- **No produto:** entra nos princípios invioláveis (§2.2) e no texto de missão. O aprendiz aprende com todas as pessoas: o vizinho, o colega da turma, o facilitador, quem pensa diferente. O app valoriza a chavruta (aprender em dupla), a escuta e a humildade intelectual. Ninguém é tratado como "aluno inferior".
- **No conselho e no desenvolvimento:** toda voz é ouvida antes de decidir: especialistas, público-alvo, críticos e quem discorda. Uma recomendação contrária não é descartada sem ser lida.
- **Limite (coerente com F-02):** aprender *com todos* não significa adorar com todos. Pessoas, filosofia e ciência ensinam como método e experiência; a fonte espiritual continua sendo a Escritura (tradição judaico-cristã). É a lição de Salomão: aprendeu com todos os povos, mas o erro foi seguir os deuses deles (1 Rs 11).

## Decididas

| # | Tema | Decisão do fundador | Diverge do conselho? | Impacto na especificação |
|---|---|---|---|---|
| F-01 | Identidade | **Cristão declarado, aberto a todos** (hospitalidade radical). Ver F-03: a raiz é **judaico-cristã** | Não | RF-01: texto de entrada declara a identidade judaico-cristã |
| F-02 | Fontes | Bíblia como norma; tradição judaica como raiz; budismo, confucionismo e outras religiões **fora** (decisão anterior do fundador: "a Bíblia basta") | Não | RN-57, enum `tradition` |
| F-03 | Cabala | **Manter. O app é judaico-cristão.** | **Sim.** O conselho (inclusive o cabalista d1) recomendou tirar a Cabala da estrutura | Rever §6.2 (Árvore) e os invariantes que proíbem termos cabalísticos. Condições mínimas sugeridas pelo d1 e pela Constituição: (1) nenhuma pontuação por Sefirá ("Gevurah nível 3" pontuaria a espiritualidade); (2) nenhum Nome divino na interface; (3) sem equivalências apresentadas como fato (`equivale_a` proibido entre tradições); (4) a tabela Sefirot → competências corrigida pelo d1 (inclui Da'at e o equilíbrio entre pares); (5) revisor judeu com veto (F-13) |
| F-04 / F-07 | Moeda e gamificação | **Piloto sem moeda** (sem Seeds, carteira e loja), sem streak e sem níveis; moeda reavaliada com dados depois do piloto | Não | I33 mantido |
| F-05 | Fé na tela | **Visível sempre**, sem opção de ocultar | **Sim.** O conselho recomendou visível por padrão, mas ocultável | RF-19: retirar o botão "ocultar". Continua valendo: fé não é condição de acesso, não gera XP e não é registrada no servidor |
| F-06 | Perdão | **Entra no MVP, com protocolo** | **Sim.** O conselho recomendou deixar fora | Rever I22 e o Dia 16. Protocolo mínimo (psicólogo r): perdoar não é reconciliar nem voltar ao agressor; nada de pressão para perdoar; Ligue 180, CVV 188 e Disque 100 visíveis na lição; revisão do psicólogo com CRP antes de publicar |
| F-09 | Texto bíblico | **Recontar + versículo-chave** com referência; sem licença no piloto | Não | RN-53 mantida |
| F-13 | Revisão teológica | Comitê: **evangélico tradicional** e **judeu** (com veto sobre conteúdo judaico, incluindo a Cabala) | Parcial. Pentecostal e católico ficam desligados | Ligar `biblical_evangelical` e um domínio `jewish` com veto; `biblical_catholic` e `biblical_pentecostal` desligados |
| F-14 | Nome da coleção | **"Gente que voltou"** | Não | Nome da coleção na interface |

## Seguem a recomendação do conselho até nova ordem

F-08 (código de conduta do Facilitador), F-11 (repositório privado, licença do currículo a decidir), F-15 (go/no-go fixado antes do piloto: 5 Missões para "formatura com ação relatada"; Visitantes não contados), F-18 (decisões pós-piloto), F-19 (revisores aprovam via GitHub, com formulário como alternativa).

## Pendentes (precisam de informação do fundador)

- **F-10:** nomes dos revisores (evangélico, judeu, psicólogo com CRP, saúde, educação).
- **F-12:** orçamento mínimo da fatia e data do primeiro uso real.
- **F-16:** estrutura jurídica e política de financiamento.
- **F-17:** cofundador ou responsável por conteúdo e comunidade.

## Atualização de 29/11/2026 (noite)

- **Nomes dos Revisores públicos: autorizado pelo fundador.** `content/reviewers.yaml` pode conter nome, conta do GitHub e domínio de cada Revisor. Cada Revisor deve ser informado disso e consentir ao aceitar o papel.
- **Orçamento e data do primeiro uso real (F-12):** o fundador decide em 30/11/2026.
- **Credo de base da declaração de fé (F-13):** em decisão; recomendação do assistente: Credo Apostólico.
