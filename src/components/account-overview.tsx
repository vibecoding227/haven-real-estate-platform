"use client";

import Link from "next/link";
import { Bell, CalendarDays, Clock3, Heart, RotateCcw } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/fixtures";

export function AccountOverview() {
  const {
    saved,
    recent,
    viewings,
    notifications,
    setNotifications,
    resetDemo,
    hydrated,
  } = useDemo();
  const recentHomes = properties.filter((property) =>
    recent.includes(property.id),
  );

  if (!hydrated) return <div className="min-h-72" />;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          [Heart, saved.length, "Saved homes", "/account/saved"],
          [
            CalendarDays,
            viewings.length,
            "Viewing requests",
            "/account/viewings",
          ],
          [Clock3, recent.length, "Recently viewed", "/properties"],
        ].map(([Icon, value, label, href]) => {
          const ItemIcon = Icon as typeof Heart;
          return (
            <Link
              key={String(label)}
              href={String(href)}
              className="bg-card hover:border-primary rounded-lg border p-6 transition-colors"
            >
              <ItemIcon className="text-primary size-5" />
              <p className="font-heading mt-6 text-4xl">{String(value)}</p>
              <p className="text-muted-foreground mt-1 text-sm">
                {String(label)}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="bg-card rounded-lg border p-6">
          <h2 className="text-3xl">Profile overview</h2>
          <dl className="mt-6 grid gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Name</dt>
              <dd className="mt-1 font-semibold">Alex Morgan</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="mt-1 font-semibold">alex@example.test</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Search preference</dt>
              <dd className="mt-1 font-semibold">European city homes</dd>
            </div>
          </dl>
        </section>
        <section className="bg-card rounded-lg border p-6">
          <Bell className="text-primary size-5" />
          <h2 className="mt-5 text-3xl">Notifications</h2>
          <p className="text-muted-foreground mt-3 text-sm leading-6">
            Receive browser-local demo updates about saved searches and
            viewings.
          </p>
          <label className="mt-6 flex items-center justify-between gap-4 border-t pt-5 text-sm font-medium">
            Property alerts
            <input
              type="checkbox"
              checked={notifications}
              onChange={(event) => setNotifications(event.target.checked)}
              className="accent-primary size-5"
            />
          </label>
        </section>
      </div>

      <section className="bg-card rounded-lg border p-6">
        <h2 className="text-3xl">Recently viewed</h2>
        {recentHomes.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {recentHomes.map((property) => (
              <Button key={property.id} variant="outline" asChild>
                <Link href={`/properties/${property.slug}`}>
                  {property.title}
                </Link>
              </Button>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground mt-3">
            Property pages you open will appear here.
          </p>
        )}
      </section>

      <section className="border-destructive/30 bg-destructive/5 rounded-lg border p-6">
        <h2 className="font-sans text-lg font-semibold">
          Reset demonstration data
        </h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Clear saves, comparisons, viewing requests, listing edits and
          preferences.
        </p>
        <Button variant="destructive" className="mt-5" onClick={resetDemo}>
          <RotateCcw /> Reset all demo data
        </Button>
      </section>
    </div>
  );
}
