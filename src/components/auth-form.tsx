"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { registerAction, signInAction } from "@/app/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { initialActionState, type ActionState } from "@/lib/auth-validation";

function SubmitButton({ registerMode }: { registerMode: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending}>
      {pending
        ? registerMode
          ? "Creating account…"
          : "Signing in…"
        : registerMode
          ? "Create account"
          : "Sign in"}
    </Button>
  );
}

function FieldError({ state, field }: { state: ActionState; field: string }) {
  const message = state.fieldErrors?.[field]?.[0];
  if (!message) return null;
  return (
    <p id={`${field}-error`} className="text-destructive mt-1 text-sm">
      {message}
    </p>
  );
}

export function AuthForm({
  mode,
  next = "/account",
}: {
  mode: "sign-in" | "register";
  next?: string;
}) {
  const registerMode = mode === "register";
  const [state, formAction] = useActionState(
    registerMode ? registerAction : signInAction,
    initialActionState,
  );

  if (state.status === "success")
    return (
      <div className="text-center" role="status" aria-live="polite">
        <CheckCircle2 className="text-primary mx-auto size-11" />
        <h2 className="mt-5 text-3xl">Confirm your email address.</h2>
        <p className="text-muted-foreground mt-3 leading-7">{state.message}</p>
        <Button className="mt-7" variant="outline" asChild>
          <Link href="/sign-in">Return to sign in</Link>
        </Button>
      </div>
    );

  return (
    <form action={formAction} className="grid gap-5" noValidate>
      <input type="hidden" name="next" value={next} />
      {registerMode && (
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            className="mt-2"
            autoComplete="name"
            required
            aria-invalid={!!state.fieldErrors?.name}
            aria-describedby={
              state.fieldErrors?.name ? "name-error" : undefined
            }
          />
          <FieldError state={state} field="name" />
        </div>
      )}
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          className="mt-2"
          autoComplete="email"
          required
          aria-invalid={!!state.fieldErrors?.email}
          aria-describedby={
            state.fieldErrors?.email ? "email-error" : undefined
          }
        />
        <FieldError state={state} field="email" />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          className="mt-2"
          autoComplete={registerMode ? "new-password" : "current-password"}
          minLength={8}
          required
          aria-invalid={!!state.fieldErrors?.password}
          aria-describedby={
            state.fieldErrors?.password ? "password-error" : undefined
          }
        />
        <FieldError state={state} field="password" />
      </div>
      {registerMode && (
        <div>
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            className="mt-2"
            autoComplete="new-password"
            minLength={8}
            required
            aria-invalid={!!state.fieldErrors?.confirmPassword}
            aria-describedby={
              state.fieldErrors?.confirmPassword
                ? "confirmPassword-error"
                : undefined
            }
          />
          <FieldError state={state} field="confirmPassword" />
        </div>
      )}
      {state.status === "error" && (
        <p
          className="border-destructive/30 bg-destructive/5 text-destructive rounded-md border p-3 text-sm"
          role="alert"
        >
          {state.message}
        </p>
      )}
      <SubmitButton registerMode={registerMode} />
      {!registerMode && (
        <Link
          href="/forgot-password"
          className="text-center text-sm underline underline-offset-4"
        >
          Forgot your password?
        </Link>
      )}
      <p className="text-muted-foreground text-center text-sm">
        {registerMode ? "Already have a Haven account?" : "New to Haven?"}{" "}
        <Link
          href={registerMode ? "/sign-in" : "/register"}
          className="text-foreground underline underline-offset-4"
        >
          {registerMode ? "Sign in" : "Register"}
        </Link>
      </p>
    </form>
  );
}
