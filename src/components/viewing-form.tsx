"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
    error: "Confirm that Haven may contact you for this demo request.",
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
  const [pending, setPending] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ViewingValues>();

  async function onSubmit(values: ViewingValues) {
    const result = viewingSchema.safeParse(values);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ViewingValues;
        setError(field, { type: "validation", message: issue.message });
      }
      return;
    }
    setPending(true);
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    addViewing(propertyId, values.date);
    router.push(`/viewings/confirmation?property=${propertySlug}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
      <div>
        <Label htmlFor="viewing-name">Full name</Label>
        <Input
          id="viewing-name"
          {...register("name")}
          className="mt-2"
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
        <span>
          I agree to be contacted about this fictional demonstration request.
        </span>
      </label>
      {errors.consent && (
        <p className="text-destructive -mt-3 text-sm">
          {errors.consent.message}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving request…" : "Request a viewing"}
      </Button>
      <p className="text-muted-foreground text-xs">
        Demo only. No message is sent and no personal information leaves this
        browser.
      </p>
    </form>
  );
}
