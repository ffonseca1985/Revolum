import { runContentBuild } from "@evolum/content";
import { readArtSources, readContent, readUi, today } from "./content-io.ts";
const r = runContentBuild({ content: readContent(), ui: readUi(), today: today(), contentChanged: false, art: readArtSources(), includeDraft: true });
console.log(r.issues.filter((i: any) => i.level === "error").length, "erros");
console.log(JSON.stringify(r.encounters?.pack, null, 1).slice(0, 600));
console.log("manifest.encounters", r.manifest?.encounters, "world?", JSON.stringify(r.manifest?.paths["raciocinio-caminhos"]?.world));
