import { test, expect } from "@playwright/test";

test("main pages load on a phone", async ({ page }) => {
  for (const path of ["/", "/services", "/reviews", "/privacy", "/terms"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("no horizontal scroll or placeholder photos on a phone", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);

  // carousel stays hidden until real photos exist (placeholders are not shown)
  await expect(page.getByRole("button", { name: "Next photo" })).toHaveCount(0);
  await expect(page.getByText("Photo coming soon")).toHaveCount(0);
});

test("call buttons use tel links", async ({ page }) => {
  await page.goto("/services");
  const links = page.getByRole("link", { name: /^Call now about / });
  await expect(links).toHaveCount(6);
  await expect(links.first()).toHaveAttribute("href", /^tel:/);
});

test("ZIP checker says whether a ZIP is covered", async ({ page }) => {
  await page.goto("/");
  const input = page.getByLabel("Where are you stuck? Enter your ZIP code.");
  await input.fill("24501");
  await expect(page.getByText("Good news, we cover 24501")).toBeVisible();
  await input.fill("90210");
  await expect(page.getByText("as a regular area")).toBeVisible();
  await page.getByRole("button", { name: "Check ZIP 24011" }).click();
  await expect(page.getByText("Good news, we cover 24011 (Roanoke)")).toBeVisible();
  await input.fill("24505");
  await expect(page.getByText("24505 is a PO box ZIP in this area")).toBeVisible();
  await page.getByRole("button", { name: "ZIP 24501", exact: true }).click();
  await expect(page.getByText("Good news, we cover 24501")).toBeVisible();
});

test("old request routes are gone", async ({ page }) => {
  expect((await page.goto("/request"))?.status()).toBe(404);
});
