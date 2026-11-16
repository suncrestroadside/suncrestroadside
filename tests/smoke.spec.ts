import { test, expect } from "@playwright/test";

test("main pages load on a phone", async ({ page }) => {
  for (const path of ["/", "/services", "/request", "/reviews", "/privacy", "/terms", "/pay"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("no horizontal scroll at phone width", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
});

test("service selection prefills the request form", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("link", { name: "Request lockout" }).click();
  await expect(page).toHaveURL(/\/request\?service=lockout/);
  await expect(page.getByLabel("Service needed")).toHaveValue("lockout");
});

test("form shows validation errors and requires consent", async ({ page }) => {
  await page.goto("/request");
  await page.getByRole("button", { name: "Request help" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Please agree to continue.")).toBeVisible();
});

test("submitting a valid request reaches confirmation with payment options", async ({ page }) => {
  await page.route("**/api/request", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) }),
  );
  await page.goto("/request?service=jumpstart");
  await page.getByLabel("Your name").fill("Jo Doe");
  await page.getByLabel("Phone number").fill("5551234567");
  await page.getByLabel("Vehicle (year, make, model)").fill("2018 Honda Civic");
  await page.getByLabel("Or type your location / nearest landmark").fill("Main St and 5th Ave");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Request help" }).click();
  await expect(page).toHaveURL(/\/request\/confirmation\?service=jumpstart/);
  await expect(page.getByRole("heading", { name: "Request received" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pay to start your service" })).toBeVisible();
});
