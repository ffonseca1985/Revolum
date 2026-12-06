import { expect, test, type Page } from "@playwright/test";

const CHECK_IN_OPTIONS = ["Bem", "Mais ou menos", "Mal", "Estou pensando em me machucar ou não quero mais viver"];

const helpDialog = (page: Page) => page.getByRole("dialog", { name: "Preciso de ajuda agora" });

async function openHelp(page: Page) {
  await page.getByRole("button", { name: "Preciso de ajuda agora" }).click();
  await expect(helpDialog(page)).toBeVisible();
}

/** Phone numbers of the call links, in the order they appear. */
async function callOrder(page: Page): Promise<string[]> {
  const hrefs = await helpDialog(page).locator('a[href^="tel:"]').evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  return hrefs.map((href) => String(href).replace("tel:", ""));
}

test.describe("Preciso de ajuda agora (RF-23, I10)", () => {
  for (const path of ["/", "/today", "/learn", "/tree", "/me", "/day/1", "/day/21", "/offline"]) {
    test(`the help button is on ${path} and opens the help`, async ({ page }) => {
      await page.goto(path);
      await openHelp(page);
      await expect(helpDialog(page).getByRole("link", { name: "Ligar para 188" })).toBeVisible();
    });
  }

  test("opening the help changes neither the URL nor the history length (CA5)", async ({ page }) => {
    await page.goto("/today");
    const before = await page.evaluate(() => ({ url: location.href, length: history.length }));
    await openHelp(page);
    await helpDialog(page).getByRole("button", { name: "Sofro violência ou tenho medo de alguém" }).click();
    await expect(helpDialog(page).getByText("O que acontece com você não é culpa sua.")).toBeVisible();
    const during = await page.evaluate(() => ({ url: location.href, length: history.length }));
    await helpDialog(page).getByRole("button", { name: "Fechar" }).click();
    await expect(helpDialog(page)).toBeHidden();
    const after = await page.evaluate(() => ({ url: location.href, length: history.length }));
    expect(during).toEqual(before);
    expect(after).toEqual(before);
  });

  test("lists SAMU 192, CVV 188, 190, 180 and 100", async ({ page }) => {
    await page.goto("/");
    await openHelp(page);
    expect(await callOrder(page)).toEqual(["192", "188", "190", "180", "100"]);
    await expect(helpDialog(page).getByRole("link", { name: /cvv\.org\.br/ })).toBeVisible();
    await expect(helpDialog(page)).not.toContainText("estamos acompanhando você");
  });

  test("violence section puts 190, 180 and 100 above 188 without changing the URL (CA6, P2)", async ({ page }) => {
    await page.goto("/me");
    const url = page.url();
    await openHelp(page);
    await helpDialog(page).getByRole("button", { name: "Sofro violência ou tenho medo de alguém" }).click();
    const dialog = helpDialog(page);
    await expect(dialog.getByText("O que acontece com você não é culpa sua. Você não precisa perdoar ninguém para pedir ajuda.")).toBeVisible();
    expect(await callOrder(page)).toEqual(["190", "180", "100", "188", "192"]);
    await expect(dialog.getByText("Delegacia da Mulher", { exact: false })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Sair agora" }).first()).toBeVisible();
    expect(page.url()).toBe(url);
  });
});

test.describe("Check-in (RF-24)", () => {
  test("the last option opens the help directly (CA1)", async ({ page }) => {
    await page.goto("/me");
    await page.getByRole("button", { name: "Estou pensando em me machucar ou não quero mais viver" }).click();
    await expect(helpDialog(page)).toBeVisible();
    await expect(helpDialog(page).getByRole("link", { name: "Ligar para 188" })).toBeVisible();
  });

  test("no request carries the check-in answer and nothing is stored (CA2, I11)", async ({ page }) => {
    const seen: string[] = [];
    page.on("request", (request) => seen.push(`${request.url()} ${JSON.stringify(request.headers())} ${request.postData() ?? ""}`));
    await page.goto("/me");
    for (const label of CHECK_IN_OPTIONS) {
      await page.getByRole("button", { name: label, exact: true }).click();
      if (await helpDialog(page).isVisible()) await helpDialog(page).getByRole("button", { name: "Fechar" }).click();
    }
    const traffic = seen.join("\n");
    for (const label of CHECK_IN_OPTIONS) expect(traffic).not.toContain(encodeURIComponent(label));
    expect(traffic).not.toMatch(/machucar|Mais%20ou%20menos|violencia/);
    const stored = await page.evaluate(async () => ({
      local: JSON.stringify(localStorage),
      session: JSON.stringify(sessionStorage),
      cookies: document.cookie,
      databases: (await indexedDB.databases()).length,
    }));
    expect(stored).toEqual({ local: "{}", session: "{}", cookies: "", databases: 0 });
  });
});

test.describe("Sair agora (RF-25)", () => {
  test("goes to a neutral screen and Back does not return to the crisis (CA1)", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Começar agora" }).click();
    await expect(page).toHaveURL(/\/today$/);
    await page.getByRole("link", { name: "Eu" }).click();
    await expect(page).toHaveURL(/\/me$/);
    await page.getByRole("button", { name: "Estou pensando em me machucar ou não quero mais viver" }).click();
    await expect(helpDialog(page)).toBeVisible();

    await helpDialog(page).getByRole("button", { name: "Sair agora" }).first().click();
    await expect(page).toHaveURL(/\/day\/1$/);
    await expect(helpDialog(page)).toBeHidden();

    await page.goBack();
    await expect(page).toHaveURL(/\/today$/);
    await expect(helpDialog(page)).toBeHidden();
    await expect(page.getByText("Ligar para 188")).toHaveCount(0);
  });
});
