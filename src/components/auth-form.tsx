"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z
  .object({
    name: z.string().optional(),
    email: z.email("Enter a valid email address."),
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (values) =>
      !values.confirmPassword || values.password === values.confirmPassword,
    { path: ["confirmPassword"], message: "Passwords do not match." },
  );

type AuthValues = z.infer<typeof schema>;

export function AuthForm({ mode }: { mode: "sign-in" | "register" }) {
  const registerMode = mode === "register";
  const [pending, setPending] = useState(false);
  const [complete, setComplete] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthValues>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    setPending(true);
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    setPending(false);
    setComplete(true);
  }

  if (complete)
    return (
      <div className="text-center" role="status">
        <CheckCircle2 className="text-primary mx-auto size-11" />
        <h2 className="mt-5 text-3xl">
          {registerMode ? "Demo profile prepared." : "Welcome back to Haven."}
        </h2>
        <p className="text-muted-foreground mt-3 leading-7">
          No account was created and no credentials were transmitted.
        </p>
        <Button className="mt-7" asChild>
          <Link href="/account">Open customer demo</Link>
        </Button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
      {registerMode && (
        <div>
          <Label htmlFor="auth-name">Full name</Label>
          <Input
            id="auth-name"
            {...register("name", { required: registerMode })}
            className="mt-2"
            autoComplete="name"
          />
        </div>
      )}
      <div>
        <Label htmlFor="auth-email">Email</Label>
        <Input
          id="auth-email"
          type="email"
          {...register("email")}
          className="mt-2"
          autoComplete="email"
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="text-destructive mt-1 text-sm">
            {errors.email.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="auth-password">Password</Label>
        <Input
          id="auth-password"
          type="password"
          {...register("password")}
          className="mt-2"
          autoComplete={registerMode ? "new-password" : "current-password"}
          aria-invalid={!!errors.password}
        />
        {errors.password && (
          <p className="text-destructive mt-1 text-sm">
            {errors.password.message}
          </p>
        )}
      </div>
      {registerMode && (
        <div>
          <Label htmlFor="auth-confirm-password">Confirm password</Label>
          <Input
            id="auth-confirm-password"
            type="password"
            {...register("confirmPassword")}
            className="mt-2"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
          />
          {errors.confirmPassword && (
            <p className="text-destructive mt-1 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      )}
      <Button size="lg" disabled={pending}>
        {pending
          ? "Checking demo details…"
          : registerMode
            ? "Create demo account"
            : "Sign in to demo"}
      </Button>
      <p className="text-muted-foreground text-center text-sm">
        {registerMode ? "Already explored Haven?" : "New to Haven?"}{" "}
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
