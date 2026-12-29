import { test, expect } from "@playwright/test";

test("main pages load on a phone", async ({ page }) => {
  for (const path of ["/", "/services", "/reviews", "/privacy", "/terms"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("no horizontal scroll at phone width; carousel works", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);

  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(page.getByRole("button", { name: "Go to photo 2" })).toHaveAttribute("aria-current", "true");
});

test("call buttons use tel links", async ({ page }) => {
  await page.goto("/services");
  const links = page.getByRole("link", { name: /^Call for / });
  await expect(links).toHaveCount(6);
  await expect(links.first()).toHaveAttribute("href", /^tel:/);
  await expect(page.getByRole("link", { name: /Call now/ }).first()).toHaveAttribute("href", /^tel:/);
});

test("ZIP checker says whether a ZIP is covered", async ({ page }) => {
  await page.goto("/");
  const input = page.getByLabel("Enter your ZIP code to see if we cover you");
  await input.fill("24501");
  await expect(page.getByText("Yes, we serve 24501")).toBeVisible();
  await input.fill("90210");
  await expect(page.getByText("isn't in our listed area")).toBeVisible();
  await page.getByRole("button", { name: "Check ZIP 24011" }).click();
  await expect(page.getByText("Yes, we serve 24011 (Roanoke)")).toBeVisible();
  await input.fill("24505");
  await expect(page.getByText("24505 is a PO box ZIP in this area")).toBeVisible();
  await page.getByRole("button", { name: "ZIP 24501", exact: true }).click();
  await expect(page.getByText("Yes, we serve 24501")).toBeVisible();
});

test("old request routes are gone", async ({ page }) => {
  expect((await page.goto("/request"))?.status()).toBe(404);
});
