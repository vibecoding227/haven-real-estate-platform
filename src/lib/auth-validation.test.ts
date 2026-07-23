import { describe, expect, it } from "vitest";
import {
  passwordUpdateSchema,
  registrationSchema,
  viewingRequestSchema,
} from "@/lib/auth-validation";

describe("customer account validation", () => {
  it("accepts a valid registration and rejects mismatched passwords", () => {
    expect(
      registrationSchema.safeParse({
        name: "Alex Morgan",
        email: "alex@example.com",
        password: "a-secure-password",
        confirmPassword: "a-secure-password",
      }).success,
    ).toBe(true);

    const mismatch = registrationSchema.safeParse({
      name: "Alex Morgan",
      email: "alex@example.com",
      password: "a-secure-password",
      confirmPassword: "something-else",
    });
    expect(mismatch.success).toBe(false);
    if (!mismatch.success)
      expect(mismatch.error.flatten().fieldErrors.confirmPassword).toContain(
        "Passwords do not match.",
      );
  });

  it("requires matching passwords during account recovery", () => {
    expect(
      passwordUpdateSchema.safeParse({
        password: "new-password",
        confirmPassword: "new-password",
      }).success,
    ).toBe(true);
    expect(
      passwordUpdateSchema.safeParse({
        password: "new-password",
        confirmPassword: "different-password",
      }).success,
    ).toBe(false);
  });

  it("validates the complete authenticated viewing request", () => {
    const valid = viewingRequestSchema.safeParse({
      propertyId: "property-1",
      propertySlug: "willow-court-residence",
      name: "Alex Morgan",
      email: "alex@example.com",
      phone: "+352 123 456",
      date: "2026-08-01",
      message: "An afternoon appointment would be ideal.",
      consent: "true",
    });
    expect(valid.success).toBe(true);

    expect(
      viewingRequestSchema.safeParse({
        propertyId: "../../unsafe",
        propertySlug: "willow-court-residence",
        name: "A",
        email: "invalid",
        phone: "123",
        date: "",
        message: "x".repeat(501),
        consent: "false",
      }).success,
    ).toBe(false);
  });
});
