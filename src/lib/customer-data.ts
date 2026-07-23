import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Profile, ViewingRequest } from "@/lib/supabase/database.types";
import { createClient } from "@/lib/supabase/server";

export async function requireCustomer(next = "/account") {
  if (!isSupabaseConfigured())
    redirect(`/sign-in?next=${encodeURIComponent(next)}`);

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;

  if (!claims?.sub) redirect(`/sign-in?next=${encodeURIComponent(next)}`);

  return {
    supabase,
    userId: claims.sub,
    email: typeof claims.email === "string" ? claims.email : "",
  };
}

export async function getAccountOverview() {
  const { supabase, userId, email } = await requireCustomer("/account");
  const [profileResult, savedResult, viewingResult] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
    supabase
      .from("saved_properties")
      .select("property_id", { count: "exact" })
      .eq("user_id", userId),
    supabase
      .from("viewing_requests")
      .select("id", { count: "exact" })
      .eq("user_id", userId),
  ]);

  if (profileResult.error) throw profileResult.error;
  if (savedResult.error) throw savedResult.error;
  if (viewingResult.error) throw viewingResult.error;

  const profile: Profile =
    profileResult.data ??
    ({
      id: userId,
      full_name: "",
      phone: null,
      search_preference: null,
      property_alerts: true,
      created_at: new Date(0).toISOString(),
      updated_at: new Date(0).toISOString(),
    } satisfies Profile);

  return {
    profile,
    email,
    savedCount: savedResult.count ?? savedResult.data.length,
    viewingCount: viewingResult.count ?? viewingResult.data.length,
  };
}

export async function getSavedPropertyIds() {
  const { supabase, userId } = await requireCustomer("/account/saved");
  const { data, error } = await supabase
    .from("saved_properties")
    .select("property_id")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map((item) => item.property_id);
}

export async function getViewingRequests(): Promise<ViewingRequest[]> {
  const { supabase, userId } = await requireCustomer("/account/viewings");
  const { data, error } = await supabase
    .from("viewing_requests")
    .select("*")
    .eq("user_id", userId)
    .order("preferred_date", { ascending: false });
  if (error) throw error;
  return data;
}
