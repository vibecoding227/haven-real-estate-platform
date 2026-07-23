import { expect, test } from "@playwright/test";

test("homepage leads into a URL-backed property search", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Find a place that feels entirely yours.",
    }),
  ).toBeVisible();
  await page.getByLabel("Location").fill("Paris");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL(/properties\?.*location=Paris/);
  await expect(page.getByText("Paris, France").first()).toBeVisible();
});

test("filters survive reload and empty states recover", async ({ page }) => {
  await page.goto("/properties?intent=buy&location=Atlantis");
  await expect(
    page.getByRole("heading", { name: "Try a broader search." }),
  ).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/location=Atlantis/);
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText(/homes matched/)).toBeVisible();
});
