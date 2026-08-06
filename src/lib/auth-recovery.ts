export const RECOVERY_COOKIE = "haven-password-recovery";

export function recoveryCookieOptions() {
  return {
    httpOnly: true,
    maxAge: 15 * 60,
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV !== "development",
  };
}

export function isValidRecoverySession(
  recoveryUserId: string | undefined,
  userId: string | undefined,
) {
  return Boolean(recoveryUserId && userId && recoveryUserId === userId);
}
