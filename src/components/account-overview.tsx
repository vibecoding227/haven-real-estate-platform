"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { Bell, CalendarDays, Clock3, Heart, RotateCcw } from "lucide-react";
import {
  updateNotificationsAction,
  updateProfileAction,
} from "@/app/account/actions";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { properties } from "@/data/fixtures";
import { initialActionState, type ActionState } from "@/lib/auth-validation";
import type { Profile } from "@/lib/supabase/database.types";

function FormStatus({ state }: { state: ActionState }) {
  if (state.status === "idle") return null;
  return (
    <p
      className={
        state.status === "error"
          ? "text-destructive text-sm"
          : "text-primary text-sm"
      }
      role={state.status === "error" ? "alert" : "status"}
      aria-live="polite"
    >
      {state.message}
    </p>
  );
}

function SaveButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Saving…" : children}
    </Button>
  );
}

export function AccountOverview({
  profile,
  email,
  savedCount,
  viewingCount,
}: {
  profile: Profile;
  email: string;
  savedCount: number;
  viewingCount: number;
}) {
  const { recent, resetDemo, hydrated } = useDemo();
  const [profileState, profileAction] = useActionState(
    updateProfileAction,
    initialActionState,
  );
  const [notificationState, notificationAction] = useActionState(
    updateNotificationsAction,
    initialActionState,
  );
  const recentHomes = properties.filter((property) =>
    recent.includes(property.id),
  );

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          [Heart, savedCount, "Saved homes", "/account/saved"],
          [CalendarDays, viewingCount, "Viewing requests", "/account/viewings"],
          [
            Clock3,
            hydrated ? recent.length : 0,
            "Recently viewed",
            "/properties",
          ],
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
          <h2 className="text-3xl">Profile</h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Keep the details used for viewing requests up to date.
          </p>
          <form action={profileAction} className="mt-6 grid gap-4" noValidate>
            <div>
              <Label htmlFor="profile-name">Full name</Label>
              <Input
                id="profile-name"
                name="fullName"
                defaultValue={profile.full_name}
                className="mt-2"
                required
                aria-invalid={!!profileState.fieldErrors?.fullName}
              />
              {profileState.fieldErrors?.fullName?.[0] && (
                <p className="text-destructive mt-1 text-sm">
                  {profileState.fieldErrors.fullName[0]}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="profile-email">Email</Label>
              <Input
                id="profile-email"
                value={email}
                className="mt-2"
                disabled
              />
            </div>
            <div>
              <Label htmlFor="profile-phone">Phone</Label>
              <Input
                id="profile-phone"
                name="phone"
                defaultValue={profile.phone ?? ""}
                className="mt-2"
                autoComplete="tel"
                aria-invalid={!!profileState.fieldErrors?.phone}
              />
            </div>
            <div>
              <Label htmlFor="profile-search">Search preference</Label>
              <Input
                id="profile-search"
                name="searchPreference"
                defaultValue={profile.search_preference ?? ""}
                className="mt-2"
                placeholder="European city homes"
                aria-invalid={!!profileState.fieldErrors?.searchPreference}
              />
            </div>
            <FormStatus state={profileState} />
            <SaveButton>Save profile</SaveButton>
          </form>
        </section>

        <section className="bg-card rounded-lg border p-6">
          <Bell className="text-primary size-5" />
          <h2 className="mt-5 text-3xl">Notifications</h2>
          <p className="text-muted-foreground mt-3 text-sm leading-6">
            Choose whether Haven should send property and shortlist updates.
          </p>
          <form action={notificationAction} className="mt-6 grid gap-5">
            <label className="flex items-center justify-between gap-4 border-t pt-5 text-sm font-medium">
              Property alerts
              <input
                type="checkbox"
                name="propertyAlerts"
                defaultChecked={profile.property_alerts}
                className="accent-primary size-5"
              />
            </label>
            <FormStatus state={notificationState} />
            <SaveButton>Save preferences</SaveButton>
          </form>
        </section>
      </div>

      <section className="bg-card rounded-lg border p-6">
        <h2 className="text-3xl">Recently viewed</h2>
        {hydrated && recentHomes.length ? (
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
            Property pages you open in this browser will appear here.
          </p>
        )}
      </section>

      <section className="border-destructive/30 bg-destructive/5 rounded-lg border p-6">
        <h2 className="font-sans text-lg font-semibold">
          Reset local demonstration data
        </h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Clear comparison, recently viewed homes and agent-dashboard edits
          stored in this browser. Account records remain safe.
        </p>
        <Button variant="destructive" className="mt-5" onClick={resetDemo}>
          <RotateCcw /> Reset local demo data
        </Button>
      </section>
    </div>
  );
}
