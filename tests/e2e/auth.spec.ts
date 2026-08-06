import { expect, test } from "@playwright/test";

test("protected account routes send signed-out visitors to sign in", async ({
  page,
}) => {
  await page.goto("/account");
  await expect(
    page.getByRole("heading", { name: "Sign in to Haven" }),
  ).toBeVisible();
  await expect
    .poll(() => {
      const url = new URL(page.url());
      return `${url.pathname}?next=${url.searchParams.get("next")}`;
    })
    .toBe("/sign-in?next=/account");
});

test("registration and password recovery expose accessible validation", async ({
  page,
}) => {
  await page.goto("/register");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();

  await page.goto("/forgot-password");
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(
    page.getByRole("alert").filter({ hasText: "Enter a valid email address." }),
  ).toBeVisible();
});

test("an invalid recovery session has a clear restart path", async ({
  page,
}) => {
  await page.goto("/update-password?error=invalid-or-expired");
  await expect(
    page.getByRole("heading", { name: "Choose a new password" }),
  ).toBeVisible();
  await expect(
    page.getByRole("alert").filter({
      hasText: "This password-reset link is invalid or has expired.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Request a new password-reset link" }),
  ).toHaveAttribute("href", "/forgot-password");
});
