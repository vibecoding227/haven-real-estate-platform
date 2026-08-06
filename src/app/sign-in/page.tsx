import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string;
    message?: string;
    error?: string;
  }>;
}) {
  const params = await searchParams;
  const configured = isSupabaseConfigured();
  return (
    <section className="container-haven grid min-h-[70vh] place-items-center py-16">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-lg border p-7 sm:p-9">
          <p className="eyebrow">Welcome back</p>
          <h1 className="mt-3 text-4xl">Sign in to Haven</h1>
          <p className="text-muted-foreground mt-3 text-sm">
            Access saved homes, viewing requests and your preferences.
          </p>
          {!configured && (
            <p className="border-primary/30 bg-primary/5 mt-5 rounded-md border p-3 text-sm">
              Customer accounts are prepared but await Supabase environment
              configuration.
            </p>
          )}
          {params.message === "signed-out" && (
            <p className="mt-5 rounded-md border p-3 text-sm" role="status">
              You have been signed out.
            </p>
          )}
          {params.message === "password-updated" && (
            <p className="mt-5 rounded-md border p-3 text-sm" role="status">
              Your password was updated. Sign in with your new password.
            </p>
          )}
          {params.error === "confirmation" && (
            <p
              className="border-destructive/30 bg-destructive/5 text-destructive mt-5 rounded-md border p-3 text-sm"
              role="alert"
            >
              That confirmation link is invalid or expired. Please try again.
            </p>
          )}
          <div className="mt-8">
            <AuthForm mode="sign-in" next={params.next} />
          </div>
        </div>
      </div>
    </section>
  );
}
