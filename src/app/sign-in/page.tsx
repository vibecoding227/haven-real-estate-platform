import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { DemoBanner } from "@/components/demo-banner";

export const metadata: Metadata = {
  title: "Sign in demonstration",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <section className="container-haven grid min-h-[70vh] place-items-center py-16">
      <div className="w-full max-w-md">
        <DemoBanner area="Authentication" />
        <div className="bg-card mt-5 rounded-lg border p-7 sm:p-9">
          <p className="eyebrow">Welcome back</p>
          <h1 className="mt-3 text-4xl">Sign in to Haven</h1>
          <p className="text-muted-foreground mt-3 text-sm">
            Use any valid-looking details. Credentials are not stored.
          </p>
          <div className="mt-8">
            <AuthForm mode="sign-in" />
          </div>
        </div>
      </div>
    </section>
  );
}
