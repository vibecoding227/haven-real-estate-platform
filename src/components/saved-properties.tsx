"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { PropertyCard } from "@/components/property-card";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/fixtures";

export function SavedProperties() {
  const { saved, hydrated } = useDemo();
  const matches = properties.filter((property) => saved.includes(property.id));

  if (!hydrated)
    return <div className="min-h-72" aria-label="Loading saved properties" />;
  if (!matches.length)
    return (
      <div className="bg-card grid min-h-96 place-items-center rounded-lg border p-8 text-center">
        <div>
          <Heart className="text-primary mx-auto size-9" />
          <h2 className="mt-5 text-4xl">Your shortlist starts here.</h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-md">
            Save homes as you browse and they will stay available in this
            browser.
          </p>
          <Button className="mt-7" asChild>
            <Link href="/properties">Explore properties</Link>
          </Button>
        </div>
      </div>
    );

  return (
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
      {matches.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
