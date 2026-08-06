import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  exchangeCodeForSession: vi.fn(),
  setCookies: undefined as
    | ((
        cookies: Array<{
          name: string;
          value: string;
          options: Record<string, unknown>;
        }>,
        headers: Record<string, string>,
      ) => void)
    | undefined,
  verifyOtp: vi.fn(),
}));

vi.mock("@/lib/supabase/config", () => ({
  isSupabaseConfigured: () => true,
}));

vi.mock("@/lib/supabase/route", () => ({
  createRouteClient: vi.fn(
    (_request: NextRequest, setCookies: typeof mocks.setCookies) => {
      mocks.setCookies = setCookies;
      return {
        auth: {
          exchangeCodeForSession: mocks.exchangeCodeForSession,
          verifyOtp: mocks.verifyOtp,
        },
      };
    },
  ),
}));

import { GET } from "@/app/auth/confirm/route";

describe("auth confirmation callback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.setCookies = undefined;
    mocks.verifyOtp.mockResolvedValue({
      data: { user: null },
      error: new Error("invalid token"),
    });
  });

  it("exchanges a recovery code, persists the session and redirects to update-password", async () => {
    mocks.exchangeCodeForSession.mockImplementation(async () => {
      mocks.setCookies?.(
        [
          {
            name: "sb-session",
            value: "session-value",
            options: { httpOnly: true, path: "/" },
          },
        ],
        { "Cache-Control": "private, no-store" },
      );
      return { data: { user: { id: "user-123" } }, error: null };
    });
    const request = new NextRequest(
      "https://haven-real-estate-platform.vercel.app/auth/confirm?code=recovery-code&next=%2Fupdate-password&flow=recovery",
    );

    const response = await GET(request);

    expect(mocks.exchangeCodeForSession).toHaveBeenCalledWith("recovery-code");
    expect(response.headers.get("location")).toBe(
      "https://haven-real-estate-platform.vercel.app/update-password",
    );
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(response.headers.get("set-cookie")).toContain(
      "haven-password-recovery=user-123",
    );
  });

  it("sends an invalid or expired recovery code to a clear error state", async () => {
    mocks.exchangeCodeForSession.mockResolvedValue({
      data: { user: null },
      error: new Error("expired code"),
    });
    const request = new NextRequest(
      "https://haven-real-estate-platform.vercel.app/auth/confirm?code=expired&next=%2Fupdate-password&flow=recovery",
    );

    const response = await GET(request);

    expect(response.headers.get("location")).toBe(
      "https://haven-real-estate-platform.vercel.app/update-password?error=invalid-or-expired",
    );
  });
});
