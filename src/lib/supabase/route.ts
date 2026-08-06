import type { NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { Database } from "@/lib/supabase/database.types";
import { requireSupabaseConfig } from "@/lib/supabase/config";

export interface RouteCookie {
  name: string;
  value: string;
  options: CookieOptions;
}

export function createRouteClient(
  request: NextRequest,
  setCookies: (cookies: RouteCookie[], headers: Record<string, string>) => void,
) {
  const { url, publishableKey } = requireSupabaseConfig();
  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: setCookies,
    },
  });
}
