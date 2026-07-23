import { describe, expect, it } from "vitest";
import {
  formatPrice,
  monthlyMortgage,
  pricePerSquareMetre,
} from "@/lib/format";

describe("property financial helpers", () => {
  it("formats sale and rental prices distinctly", () => {
    expect(formatPrice(1250000, "buy")).toContain("1,250,000");
    expect(formatPrice(4200, "rent")).toContain("/ month");
  });

  it("calculates stable rounded estimates", () => {
    expect(monthlyMortgage(1000000, 3.75, 25)).toBe(4113);
    expect(pricePerSquareMetre(900000, 120)).toBe(7500);
  });

  it("returns a larger payment for a shorter term", () => {
    expect(monthlyMortgage(800000, 3.75, 15)).toBeGreaterThan(
      monthlyMortgage(800000, 3.75, 30),
    );
  });
});
