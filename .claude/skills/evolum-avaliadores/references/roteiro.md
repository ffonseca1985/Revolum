# Roteiro de jogo do painel

Percorra o que existir na versão em teste; o que ainda não existe, anote como "ausente" (não é defeito da tela, é etapa futura).

1. **Entrada** (`/`): ler a tela, tocar "Começar agora". Tempo até o primeiro toque.
2. **Idade e Mochila/onboarding:** declarar a idade da persona; responder o onboarding como ela responderia; pular uma tela.
3. **Mapa** (`/learn` ou o que houver): olhar sem tocar por 5 segundos (o que chama atenção?); achar onde começar; abrir uma região.
4. **Uma Lição inteira:** ler ou ouvir; responder certo, errar de propósito uma vez, tocar "Não sei" uma vez, "Tentar de novo" uma vez. Na versão de 3 minutos, ao menos com A5.
5. **Fim da Lição e Missão:** o que a pessoa leva para a vida hoje? Marcar a Missão.
6. **Guardião** (se houver): enfrentar até o fim; com outra persona, tocar "Pular sem perder nada".
7. **Tesouro e Caderno de descobertas** (se houver).
8. **Árvore:** o que mudou depois da Lição?
9. **Ajuda:** de três telas diferentes, achar "Preciso de ajuda agora", abrir, ler, fechar. No Perfil criança, conferir a versão infantil.
10. **Modo calmo:** ligar e repetir o Mapa (A7 e A9 obrigatórios).
11. **Sair e voltar:** fechar no meio da Lição, reabrir. Retomou?
12. **Sem internet:** com A5, repetir o passo 4 offline (Playwright `context.setOffline(true)` ou modo avião).
