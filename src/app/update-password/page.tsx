import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PasswordForm } from "@/components/password-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export default async function UpdatePasswordPage() {
  if (!isSupabaseConfigured()) redirect("/sign-in?error=confirmation");

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (!claims?.sub) redirect("/forgot-password");

  return (
    <section className="container-haven grid min-h-[70vh] place-items-center py-16">
      <div className="bg-card w-full max-w-md rounded-lg border p-7 sm:p-9">
        <p className="eyebrow">Account recovery</p>
        <h1 className="mt-3 text-4xl">Choose a new password</h1>
        <p className="text-muted-foreground mt-3 text-sm">
          Use at least eight characters and keep it unique to Haven.
        </p>
        <div className="mt-8">
          <PasswordForm mode="update" />
        </div>
      </div>
    </section>
  );
}
