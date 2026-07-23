"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  topic: z.string().min(1, "Choose a topic."),
  message: z
    .string()
    .min(20, "Tell us a little more (at least 20 characters).")
    .max(1000),
});

type ContactValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    setPending(true);
    await new Promise((resolve) => window.setTimeout(resolve, 600));
    setPending(false);
    setSubmitted(true);
  }

  if (submitted)
    return (
      <div className="bg-olive-light/60 rounded-lg border p-8" role="status">
        <CheckCircle2 className="text-primary size-10" />
        <h2 className="mt-5 text-3xl">Thank you for getting in touch.</h2>
        <p className="text-muted-foreground mt-3 leading-7">
          This demonstration message was not sent. In a production version, a
          member of the Haven team would respond shortly.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Send another demo message
        </Button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
      <div>
        <Label htmlFor="contact-name">Full name</Label>
        <Input
          id="contact-name"
          {...register("name")}
          className="mt-2"
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p className="text-destructive mt-1 text-sm">{errors.name.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor="contact-email">Email</Label>
        <Input
          id="contact-email"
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
      <div>
        <Label htmlFor="contact-topic">How can we help?</Label>
        <select
          id="contact-topic"
          {...register("topic")}
          className="border-input bg-background mt-2 h-11 w-full rounded-md border px-3 text-sm"
          aria-invalid={!!errors.topic}
        >
          <option value="">Choose a topic</option>
          <option>Buying a home</option>
          <option>Renting a home</option>
          <option>Portfolio demonstration</option>
          <option>Something else</option>
        </select>
        {errors.topic && (
          <p className="text-destructive mt-1 text-sm">
            {errors.topic.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          {...register("message")}
          className="mt-2 min-h-36"
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="text-destructive mt-1 text-sm">
            {errors.message.message}
          </p>
        )}
      </div>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving message…" : "Send demo message"}
      </Button>
      <p className="text-muted-foreground text-xs">
        Demo only. No message or personal data leaves this browser.
      </p>
    </form>
  );
}
