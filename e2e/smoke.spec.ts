import { test, expect } from "@playwright/test";

// Smoke tests that exercise the real production bundle end-to-end:
// the app must boot, render its shell, and route correctly.

test("home page boots and renders the app shell", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/AI 3D Model Creator/i);

  // The React app mounted into #root (not a blank page).
  const root = page.locator("#root");
  await expect(root).not.toBeEmpty();

  // Header branding is present.
  await expect(
    page.getByRole("heading", { name: /Model Creator/i })
  ).toBeVisible();
});

test("the character prompt form is visible on load", async ({ page }) => {
  await page.goto("/");
  // The core create flow starts from a prompt/description field.
  const inputs = page.locator("input, textarea");
  await expect(inputs.first()).toBeVisible();
});

test("unknown routes render the 404 page", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(
    page.getByRole("heading", { name: "404" })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /return to home/i })).toHaveAttribute(
    "href",
    "/"
  );
});
