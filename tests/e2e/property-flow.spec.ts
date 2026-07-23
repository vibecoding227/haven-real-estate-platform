import { expect, test } from "@playwright/test";

test("a property can be saved and compared across routes", async ({ page }) => {
  await page.goto("/properties/willow-court-residence");
  await page.getByRole("button", { name: "Save this home" }).first().click();
  await page.getByRole("button", { name: "Add to comparison" }).first().click();

  await page.goto("/saved");
  await expect(
    page.getByRole("heading", { name: "Willow Court Residence" }),
  ).toBeVisible();

  await page.goto("/compare");
  await expect(
    page.getByRole("link", { name: "Willow Court Residence" }),
  ).toBeVisible();
});

test("viewing form exposes accessible validation", async ({ page }) => {
  await page.goto("/properties/willow-court-residence");
  await page.getByRole("button", { name: "Request a viewing" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});
