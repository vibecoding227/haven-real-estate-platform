import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  const configured = isSupabaseConfigured();
  return (
    <section className="container-haven grid min-h-[70vh] place-items-center py-16">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-lg border p-7 sm:p-9">
          <p className="eyebrow">Create your space</p>
          <h1 className="mt-3 text-4xl">Join Haven</h1>
          <p className="text-muted-foreground mt-3 text-sm">
            Build a private shortlist and manage viewing requests securely.
          </p>
          {!configured && (
            <p className="border-primary/30 bg-primary/5 mt-5 rounded-md border p-3 text-sm">
              Registration is prepared but awaits Supabase environment
              configuration.
            </p>
          )}
          <div className="mt-8">
            <AuthForm mode="register" />
          </div>
        </div>
      </div>
    </section>
  );
}
