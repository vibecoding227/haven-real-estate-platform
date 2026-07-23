import { describe, expect, it } from "vitest";
import { properties } from "@/data/fixtures";
import { filterProperties, parseSearch } from "@/lib/property-search";

describe("property search", () => {
  it("parses valid URL parameters and safely drops invalid values", () => {
    expect(
      parseSearch({
        intent: "buy",
        bedrooms: "3",
        minArea: "120",
        furnished: "sometimes",
      }),
    ).toMatchObject({
      intent: "buy",
      bedrooms: 3,
      minArea: 120,
      furnished: undefined,
    });
  });

  it("filters across intent, location, size and amenities", () => {
    const results = filterProperties(properties, {
      intent: "buy",
      location: "Luxembourg",
      bedrooms: 3,
      minArea: 140,
      amenities: ["Lift"],
    });
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every(
        (property) =>
          property.intent === "buy" &&
          property.city === "Luxembourg" &&
          property.bedrooms >= 3 &&
          property.area >= 140 &&
          property.amenities.includes("Lift"),
      ),
    ).toBe(true);
  });

  it("sorts prices in ascending order", () => {
    const results = filterProperties(properties, { sort: "price-asc" });
    for (let index = 1; index < results.length; index += 1) {
      expect(results[index].price).toBeGreaterThanOrEqual(
        results[index - 1].price,
      );
    }
  });

  it("returns an empty collection for an unmatched location", () => {
    expect(filterProperties(properties, { location: "Atlantis" })).toHaveLength(
      0,
    );
  });
});
