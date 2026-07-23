"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function HeroSearch({
  defaultIntent = "buy",
}: {
  defaultIntent?: "buy" | "rent";
}) {
  const [intent, setIntent] = useState(defaultIntent);

  return (
    <form
      action="/properties"
      className="bg-background text-foreground relative z-10 rounded-lg p-3 shadow-[0_24px_60px_rgba(31,35,27,0.18)]"
    >
      <div
        className="mb-2 flex gap-1 border-b px-2"
        role="group"
        aria-label="Listing type"
      >
        {(["buy", "rent"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setIntent(item)}
            className={`relative px-4 py-3 text-sm font-semibold capitalize ${
              intent === item
                ? "text-primary after:bg-primary after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5"
                : "text-muted-foreground"
            }`}
            aria-pressed={intent === item}
          >
            {item}
          </button>
        ))}
      </div>
      <input type="hidden" name="intent" value={intent} />
      <div className="grid gap-2 p-2 md:grid-cols-[1.5fr_0.8fr_0.8fr_auto] md:items-end">
        <div>
          <Label
            htmlFor="hero-location"
            className="mb-2 text-xs tracking-wider uppercase"
          >
            Location
          </Label>
          <Input
            id="hero-location"
            name="location"
            placeholder="City or neighbourhood"
            className="bg-muted/70 h-12 border-0 shadow-none"
          />
        </div>
        <div>
          <Label
            htmlFor="hero-max-price"
            className="mb-2 text-xs tracking-wider uppercase"
          >
            Maximum price
          </Label>
          <select
            id="hero-max-price"
            name="maxPrice"
            className="bg-muted/70 h-12 w-full rounded-md px-3 text-sm"
          >
            <option value="">Any price</option>
            {intent === "buy" ? (
              <>
                <option value="750000">€750,000</option>
                <option value="1250000">€1,250,000</option>
                <option value="2000000">€2,000,000</option>
              </>
            ) : (
              <>
                <option value="3500">€3,500 / month</option>
                <option value="5000">€5,000 / month</option>
                <option value="7000">€7,000 / month</option>
              </>
            )}
          </select>
        </div>
        <div>
          <Label
            htmlFor="hero-property-type"
            className="mb-2 text-xs tracking-wider uppercase"
          >
            Property type
          </Label>
          <select
            id="hero-property-type"
            name="propertyType"
            className="bg-muted/70 h-12 w-full rounded-md px-3 text-sm"
          >
            <option value="">All homes</option>
            <option>Apartment</option>
            <option>House</option>
            <option>Penthouse</option>
            <option>Villa</option>
          </select>
        </div>
        <Button type="submit" size="lg" className="h-12 px-6">
          <Search />
          Search
        </Button>
      </div>
    </form>
  );
}
