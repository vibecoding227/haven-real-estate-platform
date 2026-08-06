import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { safeRedirectPath } from "@/lib/auth-redirect";
import { RECOVERY_COOKIE, recoveryCookieOptions } from "@/lib/auth-recovery";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createRouteClient, type RouteCookie } from "@/lib/supabase/route";

function redirectWithCookies(
  url: URL,
  cookies: RouteCookie[],
  headers: Record<string, string>,
) {
  const response = NextResponse.redirect(url);
  cookies.forEach(({ name, value, options }) =>
    response.cookies.set(name, value, options),
  );
  Object.entries(headers).forEach(([name, value]) =>
    response.headers.set(name, value),
  );
  return response;
}

export async function GET(request: NextRequest) {
  const requestedNext = safeRedirectPath(
    request.nextUrl.searchParams.get("next"),
  );
  const recoveryFlow =
    request.nextUrl.searchParams.get("flow") === "recovery" &&
    requestedNext === "/update-password";
  const next = recoveryFlow ? "/update-password" : requestedNext;
  const errorUrl = new URL(
    recoveryFlow
      ? "/update-password?error=invalid-or-expired"
      : "/sign-in?error=confirmation",
    request.url,
  );

  if (!isSupabaseConfigured()) return NextResponse.redirect(errorUrl);

  const pendingCookies: RouteCookie[] = [];
  const pendingHeaders: Record<string, string> = {};
  const supabase = createRouteClient(request, (cookies, headers) => {
    pendingCookies.push(...cookies);
    Object.assign(pendingHeaders, headers);
  });
  const code = request.nextUrl.searchParams.get("code");
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type") as EmailOtpType | null;
  let userId: string | undefined;
  let exchangeSucceeded = false;

  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    exchangeSucceeded = !error;
    userId = data.user?.id;
  } else if (tokenHash && type) {
    const { data, error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    });
    exchangeSucceeded = !error;
    userId = data.user?.id;
  }

  if (exchangeSucceeded && (!recoveryFlow || userId)) {
    const response = redirectWithCookies(
      new URL(next, request.url),
      pendingCookies,
      pendingHeaders,
    );
    if (recoveryFlow && userId)
      response.cookies.set(RECOVERY_COOKIE, userId, recoveryCookieOptions());
    return response;
  }

  return redirectWithCookies(errorUrl, pendingCookies, pendingHeaders);
}
