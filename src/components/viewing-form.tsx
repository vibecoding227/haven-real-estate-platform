"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { createViewingRequestAction } from "@/app/account/actions";
import { useCustomer } from "@/components/customer-provider";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const viewingSchema = z.object({
  name: z.string().min(2, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a valid phone number."),
  date: z.string().min(1, "Choose a preferred date."),
  message: z
    .string()
    .max(500, "Keep your message under 500 characters.")
    .optional(),
  consent: z.literal(true, {
    error: "Confirm that Haven may contact you about this request.",
  }),
});

interface ViewingValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  message?: string;
  consent: boolean;
}

export function ViewingForm({
  propertyId,
  propertySlug,
}: {
  propertyId: string;
  propertySlug: string;
}) {
  const router = useRouter();
  const { addViewing } = useDemo();
  const { configured, authenticated, hydrated } = useCustomer();
  const [pending, setPending] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ViewingValues>();

  async function onSubmit(values: ViewingValues) {
    const validation = viewingSchema.safeParse(values);
    if (!validation.success) {
      for (const issue of validation.error.issues) {
        const field = issue.path[0] as keyof ViewingValues;
        setError(field, { type: "validation", message: issue.message });
      }
      return;
    }

    setPending(true);
    setSubmissionError("");
    const formData = new FormData();
    formData.set("propertyId", propertyId);
    formData.set("propertySlug", propertySlug);
    formData.set("name", values.name);
    formData.set("email", values.email);
    formData.set("phone", values.phone);
    formData.set("date", values.date);
    formData.set("message", values.message ?? "");
    formData.set("consent", String(values.consent));
    const result = await createViewingRequestAction(formData);

    if (result.status === "error") {
      setPending(false);
      setSubmissionError(result.message);
      for (const [field, messages] of Object.entries(
        result.fieldErrors ?? {},
      )) {
        const message = messages?.[0];
        if (message)
          setError(field as keyof ViewingValues, {
            type: "server",
            message,
          });
      }
      return;
    }

    const demoMode = result.message === "local-demo";
    if (demoMode) addViewing(propertyId, values.date);
    router.push(
      `/viewings/confirmation?property=${propertySlug}${demoMode ? "&mode=demo" : ""}`,
    );
  }

  if (hydrated && configured && !authenticated)
    return (
      <div className="bg-secondary/60 rounded-md border p-5 text-center">
        <h3 className="font-sans text-lg font-semibold">
          Sign in to request a viewing
        </h3>
        <p className="text-muted-foreground mt-2 text-sm leading-6">
          Viewing requests are kept securely in your private Haven account.
        </p>
        <Button className="mt-5" asChild>
          <Link href={`/sign-in?next=/properties/${propertySlug}`}>
            Sign in to continue
          </Link>
        </Button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
      <div>
        <Label htmlFor="viewing-name">Full name</Label>
        <Input
          id="viewing-name"
          {...register("name")}
          className="mt-2"
          autoComplete="name"
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p className="text-destructive mt-1 text-sm">{errors.name.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor="viewing-email">Email</Label>
        <Input
          id="viewing-email"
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
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="viewing-phone">Phone</Label>
          <Input
            id="viewing-phone"
            type="tel"
            {...register("phone")}
            className="mt-2"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="text-destructive mt-1 text-sm">
              {errors.phone.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="viewing-date">Preferred date</Label>
          <Input
            id="viewing-date"
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            {...register("date")}
            className="mt-2"
            aria-invalid={!!errors.date}
          />
          {errors.date && (
            <p className="text-destructive mt-1 text-sm">
              {errors.date.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <Label htmlFor="viewing-message">
          Message <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="viewing-message"
          {...register("message")}
          className="mt-2 min-h-24"
          placeholder="Tell the advisor what matters to you."
        />
      </div>
      <label className="flex items-start gap-3 text-sm leading-5">
        <input
          type="checkbox"
          {...register("consent")}
          className="accent-primary mt-0.5 size-4"
        />
        <span>I agree to be contacted about this viewing request.</span>
      </label>
      {errors.consent && (
        <p className="text-destructive -mt-3 text-sm">
          {errors.consent.message}
        </p>
      )}
      {submissionError && (
        <p
          className="border-destructive/30 bg-destructive/5 text-destructive rounded-md border p-3 text-sm"
          role="alert"
        >
          {submissionError}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving request…" : "Request a viewing"}
      </Button>
      <p className="text-muted-foreground text-xs">
        {configured
          ? "Your request is stored privately and is only visible in your account."
          : "Demo mode. No message is sent and no personal information leaves this browser."}
      </p>
    </form>
  );
}
