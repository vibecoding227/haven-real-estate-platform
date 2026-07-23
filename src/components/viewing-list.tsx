"use client";

import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/fixtures";

export function ViewingList() {
  const { viewings, hydrated } = useDemo();
  if (!hydrated) return <div className="min-h-64" />;
  if (!viewings.length)
    return (
      <div className="bg-card grid min-h-80 place-items-center rounded-lg border p-8 text-center">
        <div>
          <CalendarDays className="text-primary mx-auto size-9" />
          <h2 className="mt-5 text-3xl">No viewing requests yet.</h2>
          <p className="text-muted-foreground mt-3">
            Request a fictional viewing from any property detail page.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/properties">Browse homes</Link>
          </Button>
        </div>
      </div>
    );
  return (
    <div className="grid gap-4">
      {viewings.map((viewing) => {
        const property = properties.find(
          (item) => item.id === viewing.propertyId,
        );
        return (
          <article
            key={viewing.id}
            className="bg-card flex flex-wrap items-center justify-between gap-5 rounded-lg border p-5"
          >
            <div>
              <p className="text-muted-foreground text-xs tracking-wider uppercase">
                {viewing.status}
              </p>
              <h2 className="mt-1 text-2xl">
                {property?.title ?? "Haven property"}
              </h2>
              <p className="text-muted-foreground mt-2 text-sm">
                Preferred date:{" "}
                {new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
                  new Date(`${viewing.date}T12:00:00`),
                )}
              </p>
            </div>
            {property && (
              <Button variant="outline" asChild>
                <Link href={`/properties/${property.slug}`}>View property</Link>
              </Button>
            )}
          </article>
        );
      })}
    </div>
  );
}
