"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  emailSchema,
  passwordUpdateSchema,
  registrationSchema,
  signInSchema,
  type ActionState,
} from "@/lib/auth-validation";
import {
  getAuthOrigin,
  passwordRecoveryCallbackUrl,
  safeRedirectPath,
} from "@/lib/auth-redirect";
import { isValidRecoverySession, RECOVERY_COOKIE } from "@/lib/auth-recovery";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

function formValues(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

async function requestOrigin() {
  const requestHeaders = await headers();
  return getAuthOrigin({
    requestOrigin: requestHeaders.get("origin"),
    forwardedHost: requestHeaders.get("x-forwarded-host"),
    host: requestHeaders.get("host"),
  });
}

function configurationState(): ActionState {
  return {
    status: "error",
    message:
      "Customer accounts are awaiting Supabase configuration. Please try again after setup is complete.",
  };
}

export async function signInAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = signInSchema.safeParse(formValues(formData));
  if (!parsed.success)
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  if (!isSupabaseConfigured()) return configurationState();

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error)
    return {
      status: "error",
      message: "The email or password was not recognised.",
    };

  const next = formData.get("next");
  redirect(safeRedirectPath(typeof next === "string" ? next : null));
}

export async function registerAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = registrationSchema.safeParse(formValues(formData));
  if (!parsed.success)
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  if (!isSupabaseConfigured()) return configurationState();

  const supabase = await createClient();
  const origin = await requestOrigin();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.name },
      emailRedirectTo: `${origin}/auth/confirm?next=/account`,
    },
  });

  if (error)
    return {
      status: "error",
      message: error.message,
    };
  if (data.session) redirect("/account");

  return {
    status: "success",
    message:
      "Check your inbox to confirm your email address, then return to sign in.",
  };
}

export async function requestPasswordResetAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = emailSchema.safeParse(formValues(formData));
  if (!parsed.success)
    return {
      status: "error",
      message: "Enter a valid email address.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  if (!isSupabaseConfigured()) return configurationState();

  const supabase = await createClient();
  const origin = await requestOrigin();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: passwordRecoveryCallbackUrl(origin),
  });

  return {
    status: "success",
    message:
      "If an account exists for that address, a password-reset link is on its way.",
  };
}

export async function updatePasswordAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = passwordUpdateSchema.safeParse(formValues(formData));
  if (!parsed.success)
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  if (!isSupabaseConfigured()) return configurationState();

  const supabase = await createClient();
  const cookieStore = await cookies();
  const { data, error: sessionError } = await supabase.auth.getUser();
  if (
    sessionError ||
    !isValidRecoverySession(
      cookieStore.get(RECOVERY_COOKIE)?.value,
      data.user?.id,
    )
  )
    return {
      status: "error",
      message: "This password-reset link has expired. Request a new one.",
    };

  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });
  if (error) return { status: "error", message: error.message };

  await supabase.auth.signOut({ scope: "local" });
  cookieStore.delete(RECOVERY_COOKIE);

  return {
    status: "success",
    message: "Your password has been updated. Redirecting you to sign in.",
  };
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/sign-in?message=signed-out");
}
