import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { PasswordForm } from "@/components/password-form";
import { isValidRecoverySession, RECOVERY_COOKIE } from "@/lib/auth-recovery";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function UpdatePasswordPage() {
  let validRecoverySession = false;
  if (isSupabaseConfigured()) {
    const [supabase, cookieStore] = await Promise.all([
      createClient(),
      cookies(),
    ]);
    const { data, error } = await supabase.auth.getUser();
    validRecoverySession =
      !error &&
      isValidRecoverySession(
        cookieStore.get(RECOVERY_COOKIE)?.value,
        data.user?.id,
      );
  }

  return (
    <section className="container-haven grid min-h-[70vh] place-items-center py-16">
      <div className="bg-card w-full max-w-md rounded-lg border p-7 sm:p-9">
        <p className="eyebrow">Account recovery</p>
        <h1 className="mt-3 text-4xl">Choose a new password</h1>
        {validRecoverySession ? (
          <>
            <p className="text-muted-foreground mt-3 text-sm">
              Use at least eight characters and keep it unique to Haven.
            </p>
            <div className="mt-8">
              <PasswordForm mode="update" />
            </div>
          </>
        ) : (
          <div
            className="border-destructive/30 bg-destructive/5 text-destructive mt-6 rounded-md border p-4 text-sm leading-6"
            role="alert"
          >
            <p>This password-reset link is invalid or has expired.</p>
            <Link
              href="/forgot-password"
              className="mt-3 inline-block font-medium underline underline-offset-4"
            >
              Request a new password-reset link
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
