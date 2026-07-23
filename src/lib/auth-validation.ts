import { z } from "zod";

export const signInSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters."),
});

export const registrationSchema = signInSchema
  .extend({
    name: z
      .string()
      .trim()
      .min(2, "Enter your full name.")
      .max(120, "Keep your name under 120 characters."),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const emailSchema = z.object({
  email: z.email("Enter a valid email address."),
});

export const passwordUpdateSchema = z
  .object({
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(120, "Keep your name under 120 characters."),
  phone: z
    .string()
    .trim()
    .max(40, "Keep your phone number under 40 characters."),
  searchPreference: z
    .string()
    .trim()
    .max(160, "Keep your preference under 160 characters."),
});

export const viewingRequestSchema = z.object({
  propertyId: z.string().regex(/^[a-z0-9-]{1,80}$/),
  propertySlug: z.string().regex(/^[a-z0-9-]{1,120}$/),
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.email("Enter a valid email address.").max(254),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(40),
  date: z.iso.date("Choose a preferred date."),
  message: z
    .string()
    .trim()
    .max(500, "Keep your message under 500 characters.")
    .optional(),
  consent: z.literal("true", {
    error: "Confirm that Haven may contact you about this request.",
  }),
});

export type FieldErrors = Record<string, string[] | undefined>;

export interface ActionState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: FieldErrors;
}

export const initialActionState: ActionState = {
  status: "idle",
  message: "",
};
