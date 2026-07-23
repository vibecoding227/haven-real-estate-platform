"use server";

import { revalidatePath } from "next/cache";
import {
  profileSchema,
  viewingRequestSchema,
  type ActionState,
} from "@/lib/auth-validation";
import { requireCustomer } from "@/lib/customer-data";
import { properties } from "@/data/fixtures";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export interface CustomerSessionState {
  configured: boolean;
  authenticated: boolean;
  savedPropertyIds: string[];
}

export async function getCustomerSessionAction(): Promise<CustomerSessionState> {
  if (!isSupabaseConfigured())
    return {
      configured: false,
      authenticated: false,
      savedPropertyIds: [],
    };

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (!claims?.sub)
    return {
      configured: true,
      authenticated: false,
      savedPropertyIds: [],
    };

  const { data, error } = await supabase
    .from("saved_properties")
    .select("property_id")
    .eq("user_id", claims.sub);
  if (error)
    return {
      configured: true,
      authenticated: true,
      savedPropertyIds: [],
    };

  return {
    configured: true,
    authenticated: true,
    savedPropertyIds: data.map((item) => item.property_id),
  };
}

export async function setSavedPropertyAction(
  propertyId: string,
  shouldSave: boolean,
) {
  if (!properties.some((property) => property.id === propertyId))
    return { ok: false, message: "That property could not be found." };
  if (!isSupabaseConfigured())
    return { ok: false, message: "Supabase is not configured." };

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (!claims?.sub)
    return {
      ok: false,
      message: "Sign in to save homes to your private shortlist.",
    };

  const query = shouldSave
    ? supabase
        .from("saved_properties")
        .upsert(
          { user_id: claims.sub, property_id: propertyId },
          { onConflict: "user_id,property_id" },
        )
    : supabase
        .from("saved_properties")
        .delete()
        .eq("user_id", claims.sub)
        .eq("property_id", propertyId);
  const { error } = await query;

  if (error)
    return {
      ok: false,
      message: "Your shortlist could not be updated. Please try again.",
    };

  revalidatePath("/account");
  revalidatePath("/account/saved");
  return {
    ok: true,
    message: shouldSave ? "Saved home" : "Removed saved home",
  };
}

export async function updateProfileAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = profileSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    searchPreference: formData.get("searchPreference"),
  });
  if (!parsed.success)
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };

  const { supabase, userId } = await requireCustomer("/account");
  const { error } = await supabase.from("profiles").upsert({
    id: userId,
    full_name: parsed.data.fullName,
    phone: parsed.data.phone || null,
    search_preference: parsed.data.searchPreference || null,
  });
  if (error)
    return {
      status: "error",
      message: "Your profile could not be saved. Please try again.",
    };

  revalidatePath("/account");
  return { status: "success", message: "Profile updated." };
}

export async function updateNotificationsAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const propertyAlerts = formData.get("propertyAlerts") === "on";
  const { supabase, userId } = await requireCustomer("/account");
  const { error } = await supabase
    .from("profiles")
    .update({ property_alerts: propertyAlerts })
    .eq("id", userId);
  if (error)
    return {
      status: "error",
      message: "Notification preferences could not be saved.",
    };

  revalidatePath("/account");
  return { status: "success", message: "Notification preferences updated." };
}

export async function createViewingRequestAction(
  formData: FormData,
): Promise<ActionState> {
  const parsed = viewingRequestSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success)
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  if (!isSupabaseConfigured())
    return {
      status: "success",
      message: "local-demo",
    };

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (!claims?.sub)
    return {
      status: "error",
      message: "Sign in before requesting a private viewing.",
    };

  const { error } = await supabase.from("viewing_requests").insert({
    user_id: claims.sub,
    property_id: parsed.data.propertyId,
    preferred_date: parsed.data.date,
    full_name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    message: parsed.data.message || null,
  });
  if (error)
    return {
      status: "error",
      message: "Your viewing request could not be saved. Please try again.",
    };

  revalidatePath("/account");
  revalidatePath("/account/viewings");
  return { status: "success", message: "Viewing request saved." };
}
