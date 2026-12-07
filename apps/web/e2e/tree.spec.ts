import { expect, test } from "@playwright/test";
import { declareAndSkipOnboarding, playUntilEnd, readProfileStore, waitForOfflineReady } from "./helpers";

/*
 * J5: the Árvore on the device. Needs a preview build (EVOLUM_INCLUDE_DRAFT=1): Day 1 is still draft.
 */

const list = (page: import("@playwright/test").Page) => page.getByRole("list", { name: "O que tem na sua árvore" });

test("J5 ready-when: offline, Tentei on the Day 1 mission grows a root that stays", async ({ page, context }) => {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") posts.push(`${request.method()} ${request.url()}`);
  });

  await page.goto("/");
  await waitForOfflineReady(page);
  await context.setOffline(true);

  // RN-13: water before anything else.
  await page.goto("/tree");
  await expect(list(page).locator('[data-part="water"]')).toContainText("Água");
  await expect(page.getByTestId("tree-drawing").locator('[data-part="root"]')).toHaveCount(0);

  await page.goto("/");
  await page.getByRole("link", { name: "Começar agora" }).click();
  await declareAndSkipOnboarding(page);
  await page.getByRole("button", { name: "Começar a lição" }).click();
  await playUntilEnd(page);
  await page.getByRole("button", { name: "Ver a missão" }).click();
  await expect(page.getByRole("heading", { name: "Missão do Dia" })).toBeVisible();
  await page.getByRole("button", { name: "Tentei" }).click();
  // The mark is written on the device before leaving the screen.
  await expect
    .poll(async () => ((await readProfileStore(page, "sync_queue")) as { type: string }[]).some((event) => event.type === "mission_status"))
    .toBe(true);

  await page.goto("/tree");
  await expect(list(page).locator('[data-part="roots"]')).toContainText("1 missão feita ou tentada");
  await expect(list(page).locator('[data-part="branches"]')).toContainText("Mente e números");
  await expect(page.getByTestId("tree-drawing").locator('[data-part="root"]')).toHaveCount(1);
  // RF-16 CA4: the list reads Água, Raízes, Galhos, Folhas, Jardim.
  await expect(list(page).locator("li")).toHaveText([/^Água/, /^Raízes/, /^Galhos/, /^Folhas/, /^Jardim/]);
  // RF-16 CA7 and I48: no number in the drawing, no XP on the page.
  await expect(page.getByTestId("tree-drawing")).not.toContainText(/\d/);
  await expect(page.getByRole("main")).not.toContainText("XP");

  // I5: nothing removes it.
  await page.reload();
  await expect(page.getByTestId("tree-drawing").locator('[data-part="root"]')).toHaveCount(1);
  expect(posts).toEqual([]);
});
