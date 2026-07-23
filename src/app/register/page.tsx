import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { DemoBanner } from "@/components/demo-banner";

export const metadata: Metadata = {
  title: "Registration demonstration",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <section className="container-haven grid min-h-[70vh] place-items-center py-16">
      <div className="w-full max-w-md">
        <DemoBanner area="Registration" />
        <div className="bg-card mt-5 rounded-lg border p-7 sm:p-9">
          <p className="eyebrow">Create your space</p>
          <h1 className="mt-3 text-4xl">Join Haven</h1>
          <p className="text-muted-foreground mt-3 text-sm">
            This form validates realistically but creates no real account.
          </p>
          <div className="mt-8">
            <AuthForm mode="register" />
          </div>
        </div>
      </div>
    </section>
  );
}
