import { siteConfig } from "@/lib/site";

const INTERNAL_ORIGIN = "https://haven.invalid";

interface AuthOriginOptions {
  nodeEnv?: string;
  requestOrigin?: string | null;
  forwardedHost?: string | null;
  host?: string | null;
  vercelProductionUrl?: string | null;
}

function localhostOrigin(
  requestOrigin?: string | null,
  forwardedHost?: string | null,
  host?: string | null,
) {
  for (const candidate of [
    requestOrigin,
    forwardedHost ? `http://${forwardedHost}` : null,
    host ? `http://${host}` : null,
  ]) {
    if (!candidate) continue;
    try {
      const url = new URL(candidate);
      if (url.hostname === "localhost" || url.hostname === "127.0.0.1")
        return url.origin;
    } catch {
      // Ignore malformed request headers and use the fixed local fallback.
    }
  }
  return "http://localhost:3000";
}

export function getAuthOrigin({
  nodeEnv = process.env.NODE_ENV,
  requestOrigin,
  forwardedHost,
  host,
  vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL,
}: AuthOriginOptions = {}) {
  if (nodeEnv === "development")
    return localhostOrigin(requestOrigin, forwardedHost, host);

  if (vercelProductionUrl) {
    try {
      return new URL(`https://${vercelProductionUrl}`).origin;
    } catch {
      // Fall through to Haven's canonical production origin.
    }
  }

  return siteConfig.url;
}

export function passwordRecoveryCallbackUrl(origin: string) {
  const callbackUrl = new URL("/auth/confirm", origin);
  callbackUrl.searchParams.set("next", "/update-password");
  callbackUrl.searchParams.set("flow", "recovery");
  return callbackUrl.toString();
}

export function safeRedirectPath(value: string | null, fallback = "/account") {
  if (!value?.startsWith("/") || value.startsWith("//") || value.includes("\\"))
    return fallback;

  try {
    const url = new URL(value, INTERNAL_ORIGIN);
    if (url.origin !== INTERNAL_ORIGIN) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
