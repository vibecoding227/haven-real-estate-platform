"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import {
  requestPasswordResetAction,
  updatePasswordAction,
} from "@/app/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { initialActionState } from "@/lib/auth-validation";

function SubmitButton({ mode }: { mode: "request" | "update" }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending}>
      {pending
        ? mode === "request"
          ? "Sending reset link…"
          : "Updating password…"
        : mode === "request"
          ? "Send reset link"
          : "Update password"}
    </Button>
  );
}

function PasswordUpdateSuccess({ message }: { message: string }) {
  const router = useRouter();

  useEffect(() => {
    const redirectTimer = window.setTimeout(
      () => router.replace("/sign-in?message=password-updated"),
      1800,
    );
    return () => window.clearTimeout(redirectTimer);
  }, [router]);

  return (
    <div className="text-center" role="status" aria-live="polite">
      <CheckCircle2 className="text-primary mx-auto size-11" />
      <h2 className="mt-5 text-3xl">Password updated.</h2>
      <p className="text-muted-foreground mt-3 leading-7">{message}</p>
      <Button className="mt-7" asChild>
        <Link href="/sign-in?message=password-updated">
          Continue to sign in
        </Link>
      </Button>
    </div>
  );
}

export function PasswordForm({ mode }: { mode: "request" | "update" }) {
  const [state, formAction] = useActionState(
    mode === "request" ? requestPasswordResetAction : updatePasswordAction,
    initialActionState,
  );

  if (state.status === "success" && mode === "update")
    return <PasswordUpdateSuccess message={state.message} />;

  if (state.status === "success")
    return (
      <div className="text-center" role="status" aria-live="polite">
        <CheckCircle2 className="text-primary mx-auto size-11" />
        <h2 className="mt-5 text-3xl">Check your inbox.</h2>
        <p className="text-muted-foreground mt-3 leading-7">{state.message}</p>
        <Button className="mt-7" asChild>
          <Link href="/sign-in">Return to sign in</Link>
        </Button>
      </div>
    );

  return (
    <form action={formAction} className="grid gap-5" noValidate>
      {mode === "request" ? (
        <div>
          <Label htmlFor="reset-email">Email</Label>
          <Input
            id="reset-email"
            name="email"
            type="email"
            className="mt-2"
            autoComplete="email"
            required
            aria-invalid={!!state.fieldErrors?.email}
            aria-describedby={
              state.fieldErrors?.email ? "reset-email-error" : undefined
            }
          />
          {state.fieldErrors?.email?.[0] && (
            <p id="reset-email-error" className="text-destructive mt-1 text-sm">
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>
      ) : (
        <>
          <div>
            <Label htmlFor="new-password">New password</Label>
            <Input
              id="new-password"
              name="password"
              type="password"
              className="mt-2"
              autoComplete="new-password"
              minLength={8}
              required
              aria-invalid={!!state.fieldErrors?.password}
              aria-describedby={
                state.fieldErrors?.password ? "new-password-error" : undefined
              }
            />
            {state.fieldErrors?.password?.[0] && (
              <p
                id="new-password-error"
                className="text-destructive mt-1 text-sm"
              >
                {state.fieldErrors.password[0]}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="new-password-confirm">Confirm new password</Label>
            <Input
              id="new-password-confirm"
              name="confirmPassword"
              type="password"
              className="mt-2"
              autoComplete="new-password"
              minLength={8}
              required
              aria-invalid={!!state.fieldErrors?.confirmPassword}
              aria-describedby={
                state.fieldErrors?.confirmPassword
                  ? "new-password-confirm-error"
                  : undefined
              }
            />
            {state.fieldErrors?.confirmPassword?.[0] && (
              <p
                id="new-password-confirm-error"
                className="text-destructive mt-1 text-sm"
              >
                {state.fieldErrors.confirmPassword[0]}
              </p>
            )}
          </div>
        </>
      )}
      {state.status === "error" && (
        <p
          className="border-destructive/30 bg-destructive/5 text-destructive rounded-md border p-3 text-sm"
          role="alert"
        >
          {state.message}
        </p>
      )}
      <SubmitButton mode={mode} />
    </form>
  );
}
