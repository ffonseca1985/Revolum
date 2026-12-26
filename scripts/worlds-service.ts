/**
 * `pnpm worlds:service`: local multi-user service of Muitos Mundos, with no screen (docs/adr/muitos-mundos.md).
 * Fictional people, 127.0.0.1 only, state in memory. It is not part of any build.
 * Contract for the design session: projects/propostas/19-2026-12-23-pedido-design-muitos-mundos.md.
 */
import { createWorldsServer } from "./worlds-service/server.ts";

const port = Number(process.env.PORT ?? 4180);
createWorldsServer().listen(port, "127.0.0.1", () => {
  console.log(`Muitos Mundos, serviço local: http://127.0.0.1:${port}`);
});
