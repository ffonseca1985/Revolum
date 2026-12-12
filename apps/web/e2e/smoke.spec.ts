import { expect, test } from "@playwright/test";

test("entry screen (RF-01): what Evolum is, two buttons and the help button", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Evolum");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("Um projeto cristão, com raiz judaica declarada, aberto a todas as pessoas.")).toBeVisible();
  await expect(page.getByText("O essencial é gratuito para sempre.")).toBeVisible();
  await expect(page.getByText("Não vendemos seus dados.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Experimentar uma situação" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Já tenho conta" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Preciso de ajuda agora" })).toBeVisible();
  // CA3: forbidden words.
  await expect(page.locator("body")).not.toContainText(/Duolingo|transformar o mundo/i);
});

test("entry screen sends no request with personal data before 'Experimentar uma situação' (RF-01 CA2)", async ({ page }) => {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") posts.push(request.url());
  });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(posts).toEqual([]);
});
