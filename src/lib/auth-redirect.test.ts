import { describe, expect, it } from "vitest";
import {
  getAuthOrigin,
  passwordRecoveryCallbackUrl,
  safeRedirectPath,
} from "@/lib/auth-redirect";

describe("authentication redirects", () => {
  it("uses localhost during development and Haven's Vercel origin in production", () => {
    expect(
      getAuthOrigin({
        nodeEnv: "development",
        requestOrigin: "http://localhost:3100",
      }),
    ).toBe("http://localhost:3100");
    expect(
      getAuthOrigin({
        nodeEnv: "production",
        vercelProductionUrl: "haven-real-estate-platform.vercel.app",
      }),
    ).toBe("https://haven-real-estate-platform.vercel.app");
  });

  it("builds the recovery callback with the update-password target", () => {
    const redirectUrl = new URL(
      passwordRecoveryCallbackUrl(
        "https://haven-real-estate-platform.vercel.app",
      ),
    );
    expect(redirectUrl.pathname).toBe("/auth/confirm");
    expect(redirectUrl.searchParams.get("next")).toBe("/update-password");
    expect(redirectUrl.searchParams.get("flow")).toBe("recovery");
  });

  it("accepts only same-origin relative redirect paths", () => {
    expect(safeRedirectPath("/update-password")).toBe("/update-password");
    expect(safeRedirectPath("https://attacker.example/reset")).toBe("/account");
    expect(safeRedirectPath("//attacker.example/reset")).toBe("/account");
    expect(safeRedirectPath("/\\attacker.example/reset")).toBe("/account");
  });
});
