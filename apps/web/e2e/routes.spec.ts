import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

// MJ-3: /day/1 to /day/30 (MAX_DAY_NUMBER), whatever the day_count of the Trilha ativa.
const DAYS = Array.from({ length: 30 }, (_, index) => `/day/${index + 1}`);
const LEARN_PAGES = ["/today", "/learn", "/tree", "/me", ...DAYS];

test.describe("learner routes (§8.6, RF-09)", () => {
  for (const day of ["/day/5", "/day/21"]) {
    test(`${day} answers 200 and says "Em breve" (CA2, CA3)`, async ({ page }) => {
      const response = await page.goto(day);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { name: "Em breve" })).toBeVisible();
    });
  }

  test("every learner page answers 200", async ({ request }) => {
    for (const route of LEARN_PAGES) {
      expect((await request.get(route)).status(), route).toBe(200);
    }
    expect((await request.get("/day/31")).status()).toBe(404);
  });

  test("MJ-3: a Day above the day_count of the Trilha ativa answers 200 and says how many Paradas it has", async ({ page }) => {
    const response = await page.goto("/day/30");
    expect(response?.status()).toBe(200);
    await expect(page.getByText("Este caminho tem 21 Paradas.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Ver Aprender" })).toHaveAttribute("href", "/learn");
  });

  test("build: no page of (learn) is dynamic", () => {
    const manifest = JSON.parse(readFileSync(path.join(import.meta.dirname, "../.next/prerender-manifest.json"), "utf8")) as {
      routes: Record<string, unknown>;
    };
    const prerendered = Object.keys(manifest.routes);
    for (const route of LEARN_PAGES) expect(prerendered, route).toContain(route);
  });

  test("the four tabs are always visible with label (RF-07)", async ({ page }) => {
    await page.goto("/today");
    const nav = page.getByRole("navigation", { name: "Principal" });
    for (const label of ["Hoje", "Aprender", "Minha Árvore", "Eu"]) {
      const link = nav.getByRole("link", { name: label });
      await expect(link).toBeVisible();
      const box = await link.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(48);
    }
    await expect(nav.getByRole("link", { name: "Hoje" })).toHaveAttribute("aria-current", "page");
  });
});
