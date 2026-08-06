import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  cookieDelete: vi.fn(),
  cookieGet: vi.fn(),
  getUser: vi.fn(),
  resetPasswordForEmail: vi.fn(),
  signOut: vi.fn(),
  updateUser: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    delete: mocks.cookieDelete,
    get: mocks.cookieGet,
  })),
  headers: vi.fn(async () => ({
    get: (name: string) =>
      name === "origin"
        ? "https://untrusted-preview.vercel.app"
        : name === "x-forwarded-host"
          ? "untrusted-preview.vercel.app"
          : null,
  })),
}));

vi.mock("next/navigation", () => ({
  redirect: vi.fn((destination: string) => {
    throw new Error(`Unexpected redirect to ${destination}`);
  }),
}));

vi.mock("@/lib/supabase/config", () => ({
  isSupabaseConfigured: () => true,
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(async () => ({
    auth: {
      getUser: mocks.getUser,
      resetPasswordForEmail: mocks.resetPasswordForEmail,
      signOut: mocks.signOut,
      updateUser: mocks.updateUser,
    },
  })),
}));

import {
  requestPasswordResetAction,
  updatePasswordAction,
} from "@/app/auth-actions";
import { initialActionState } from "@/lib/auth-validation";

describe("password recovery actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv(
      "VERCEL_PROJECT_PRODUCTION_URL",
      "haven-real-estate-platform.vercel.app",
    );
    mocks.resetPasswordForEmail.mockResolvedValue({ error: null });
    mocks.signOut.mockResolvedValue({ error: null });
    mocks.updateUser.mockResolvedValue({ error: null });
  });

  it("sends recovery mail to the canonical callback and update-password target", async () => {
    const formData = new FormData();
    formData.set("email", "alex@example.com");

    const state = await requestPasswordResetAction(
      initialActionState,
      formData,
    );

    expect(state.status).toBe("success");
    expect(mocks.resetPasswordForEmail).toHaveBeenCalledWith(
      "alex@example.com",
      {
        redirectTo:
          "https://haven-real-estate-platform.vercel.app/auth/confirm?next=%2Fupdate-password&flow=recovery",
      },
    );
  });

  it("updates the password only for the user marked by a recovery callback", async () => {
    mocks.cookieGet.mockReturnValue({ value: "user-123" });
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "user-123" } },
      error: null,
    });
    const formData = new FormData();
    formData.set("password", "a-new-secure-password");
    formData.set("confirmPassword", "a-new-secure-password");

    const state = await updatePasswordAction(initialActionState, formData);

    expect(state.status).toBe("success");
    expect(mocks.updateUser).toHaveBeenCalledWith({
      password: "a-new-secure-password",
    });
    expect(mocks.signOut).toHaveBeenCalledWith({ scope: "local" });
    expect(mocks.cookieDelete).toHaveBeenCalledWith("haven-password-recovery");
  });

  it("rejects an expired or invalid recovery session", async () => {
    mocks.cookieGet.mockReturnValue(undefined);
    mocks.getUser.mockResolvedValue({
      data: { user: null },
      error: new Error("expired"),
    });
    const formData = new FormData();
    formData.set("password", "a-new-secure-password");
    formData.set("confirmPassword", "a-new-secure-password");

    const state = await updatePasswordAction(initialActionState, formData);

    expect(state).toMatchObject({
      status: "error",
      message: "This password-reset link has expired. Request a new one.",
    });
    expect(mocks.updateUser).not.toHaveBeenCalled();
  });
});
