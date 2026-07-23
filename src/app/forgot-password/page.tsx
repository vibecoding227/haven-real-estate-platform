import type { Metadata } from "next";
import Link from "next/link";
import { PasswordForm } from "@/components/password-form";

export const metadata: Metadata = {
  title: "Reset your password",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <section className="container-haven grid min-h-[70vh] place-items-center py-16">
      <div className="bg-card w-full max-w-md rounded-lg border p-7 sm:p-9">
        <p className="eyebrow">Account recovery</p>
        <h1 className="mt-3 text-4xl">Reset your password</h1>
        <p className="text-muted-foreground mt-3 text-sm leading-6">
          We will send a secure reset link if the email belongs to a Haven
          account.
        </p>
        <div className="mt-8">
          <PasswordForm mode="request" />
        </div>
        <Link
          href="/sign-in"
          className="mt-6 block text-center text-sm underline underline-offset-4"
        >
          Back to sign in
        </Link>
      </div>
    </section>
  );
}
