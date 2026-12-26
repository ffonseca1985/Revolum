import path from "node:path";
import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";
import { config as baseConfig } from "../base.js";
import { domainConfig } from "../domain.js";
import { nextJsConfig } from "../next.js";
import { isForbiddenPackage } from "../restrictions.js";

// Virtual files: ESLint only uses the path to match each scope's globs.
const cwd = path.dirname(fileURLToPath(import.meta.url));

async function ruleIds(config, relativePath, code) {
  const eslint = new ESLint({ cwd, overrideConfigFile: true, overrideConfig: config });
  const [result] = await eslint.lintText(code, { filePath: path.join(cwd, relativePath) });
  return result.messages.map((m) => m.ruleId ?? `fatal: ${m.message}`);
}

const PAGE = "export default function Page() { return null; }";

describe("global bans", () => {
  it.each([
    'import OpenAI from "openai";',
    'import Anthropic from "@anthropic-ai/sdk";',
    'import { generateText } from "ai";',
    'import { openai } from "@ai-sdk/openai";',
    'import { ChatOpenAI } from "@langchain/openai";',
    'import { create } from "zustand";',
    'import { useQuery } from "@tanstack/react-query";',
    'import { useTranslations } from "next-intl";',
    'import { motion } from "motion/react";',
    'import { replayIntegration } from "@sentry/nextjs";',
    'import "@sentry-internal/replay";',
    'import lottie from "lottie-web";',
    'import { DotLottie } from "@lottiefiles/dotlottie-web";',
    'import { Rive } from "@rive-app/canvas";',
    'import { Application } from "pixi.js";',
    'import * as THREE from "three";',
    'import { OrbitControls } from "three/addons/controls/OrbitControls.js";',
    'import Phaser from "phaser";',
    'import { gsap } from "gsap";',
    'import { ScrollTrigger } from "gsap/ScrollTrigger";',
  ])("rejects %s", async (code) => {
    expect(await ruleIds(baseConfig, "src/x.ts", code)).toContain("no-restricted-imports");
  });

  it("rejects Sentry.replayIntegration() and replaysSessionSampleRate", async () => {
    const code =
      'import * as Sentry from "@sentry/nextjs";\nSentry.init({ integrations: [Sentry.replayIntegration()], replaysSessionSampleRate: 0 });';
    const ids = await ruleIds(baseConfig, "src/x.ts", code);
    expect(ids.filter((id) => id === "no-restricted-syntax")).toHaveLength(2);
  });

  it("accepts ordinary imports", async () => {
    expect(await ruleIds(baseConfig, "src/x.ts", 'import { z } from "zod";\nexport const s = z.string();')).toEqual([]);
  });

  it("rejects internal paths of another package", async () => {
    for (const target of ["@evolum/learning/src/domain/index.ts", "@evolum/identity/infra/schema", "@evolum/economy/application"]) {
      expect(await ruleIds(baseConfig, "src/x.ts", `import { a } from "${target}";\nexport const b = a;`)).toContain("no-restricted-imports");
    }
  });

  it("isForbiddenPackage matches scopes and exact names", () => {
    expect(isForbiddenPackage("@anthropic-ai/sdk")).toBe(true);
    expect(isForbiddenPackage("ai")).toBe(true);
    expect(isForbiddenPackage("aio")).toBe(false);
    expect(isForbiddenPackage("zod")).toBe(false);
    expect(isForbiddenPackage("lottie-web")).toBe(true);
    expect(isForbiddenPackage("@rive-app/react-canvas")).toBe(true);
    expect(isForbiddenPackage("three")).toBe(true);
    expect(isForbiddenPackage("threejs-math")).toBe(false);
  });
});

describe("domain packages", () => {
  it("rejects Math.random in any layer", async () => {
    expect(await ruleIds(domainConfig, "src/application/x.ts", "export const n = Math.random();")).toContain("no-restricted-properties");
  });

  it.each([
    'import { cookies } from "next/headers";',
    'import { eq } from "drizzle-orm";',
    'import type { Database } from "@evolum/db";',
    'import type { LearningRepositories } from "@evolum/learning/ports";',
    'import { s } from "../infra/schema.ts";',
    'import { p } from "../ports/index.ts";',
  ])("src/domain rejects %s", async (code) => {
    expect(await ruleIds(domainConfig, "src/domain/rules.ts", `${code}\nexport const z = 1;`)).toContain("no-restricted-imports");
  });

  it.each(['import { eq } from "drizzle-orm";', 'import type { Database } from "@evolum/db";', 'import { r } from "../infra/repositories.ts";'])(
    "src/ports and src/application reject %s",
    async (code) => {
      expect(await ruleIds(domainConfig, "src/ports/index.ts", `${code}\nexport const z = 1;`)).toContain("no-restricted-imports");
      expect(await ruleIds(domainConfig, "src/application/use-case.ts", `${code}\nexport const z = 1;`)).toContain("no-restricted-imports");
    },
  );

  it("another domain is reached only through /ports or /composition", async () => {
    expect(await ruleIds(domainConfig, "src/infra/x.ts", 'import { DOMAIN } from "@evolum/identity";\nexport const z = DOMAIN;')).toContain("no-restricted-imports");
    expect(await ruleIds(domainConfig, "src/infra/x.ts", 'import { a } from "@evolum/identity/domain";\nexport const z = a;')).toContain("no-restricted-imports");
    expect(
      await ruleIds(domainConfig, "src/application/x.ts", 'import type { IdentityRepositories } from "@evolum/identity/ports";\nexport type Z = IdentityRepositories;'),
    ).toEqual([]);
    expect(
      await ruleIds(domainConfig, "src/composition.ts", 'import { createIdentityRepositories } from "@evolum/identity/composition";\nexport const z = createIdentityRepositories;'),
    ).toEqual([]);
  });

  it("src/infra may use drizzle-orm and @evolum/db", async () => {
    expect(await ruleIds(domainConfig, "src/infra/x.ts", 'import { eq } from "drizzle-orm";\nimport type { Database } from "@evolum/db";\nexport const z = eq;')).toEqual([]);
  });
});

describe("apps/web", () => {
  it("(learn) rejects next/headers and cookies()", async () => {
    const ids = await ruleIds(
      nextJsConfig,
      "app/(learn)/today/page.tsx",
      'import { cookies } from "next/headers";\nexport default async function Page() { await cookies(); return null; }',
    );
    expect(ids).toContain("no-restricted-imports");
    expect(ids).toContain("no-restricted-syntax");
  });

  it("(learn) rejects session modules and keeps the global bans", async () => {
    expect(await ruleIds(nextJsConfig, "app/(learn)/day/[n]/page.tsx", `import { auth } from "@/lib/auth/server";\n${PAGE}`)).toContain(
      "no-restricted-imports",
    );
    expect(await ruleIds(nextJsConfig, "app/(learn)/me/page.tsx", `import OpenAI from "openai";\n${PAGE}`)).toContain("no-restricted-imports");
  });

  it("outside (learn), next/headers is allowed", async () => {
    expect(
      await ruleIds(
        nextJsConfig,
        "app/facilitator/page.tsx",
        'import { cookies } from "next/headers";\nexport default async function Page() { await cookies(); return null; }',
      ),
    ).toEqual([]);
  });

  it("the Sefirot map never imports progress or personal space", async () => {
    expect(await ruleIds(nextJsConfig, "lib/screens/sefirot-map/view.tsx", 'import { x } from "@evolum/economy/domain";\nexport const y = x;')).toContain(
      "no-restricted-imports",
    );
    expect(await ruleIds(nextJsConfig, "lib/screens/sefirot-map/view.tsx", 'import { x } from "../../local/personal";\nexport const y = x;')).toContain(
      "no-restricted-imports",
    );
  });

  it("only lib/api/authed.ts sends cookies with fetch", async () => {
    const withCookie = 'export const r = () => fetch("/api/me");';
    const omit = 'export const r = () => fetch("/packs/a.json", { credentials: "omit" });';
    expect(await ruleIds(nextJsConfig, "lib/screens/lesson/load.ts", withCookie)).toContain("no-restricted-syntax");
    expect(await ruleIds(nextJsConfig, "lib/screens/lesson/load.ts", omit)).toEqual([]);
    expect(await ruleIds(nextJsConfig, "lib/api/authed.ts", withCookie)).toEqual([]);
  });
});

/** Exceção aprovada pelo fundador em 24/12/2026 (rua 3D): `three` only in apps/web/lib/screens/street/gl.ts. */
describe("street 3D exception", () => {
  it("allows three in the street entry file", async () => {
    expect(await ruleIds(nextJsConfig, "lib/screens/street/gl.ts", 'export * from "three";')).not.toContain("no-restricted-imports");
  });
  it("still rejects three anywhere else, other engines in the entry file too", async () => {
    expect(await ruleIds(nextJsConfig, "lib/screens/street/world.ts", 'import * as THREE from "three";')).toContain("no-restricted-imports");
    expect(await ruleIds(nextJsConfig, "lib/screens/planet/x.ts", 'import * as THREE from "three";')).toContain("no-restricted-imports");
    expect(await ruleIds(nextJsConfig, "lib/screens/street/gl.ts", 'import Phaser from "phaser";')).toContain("no-restricted-imports");
  });
});
