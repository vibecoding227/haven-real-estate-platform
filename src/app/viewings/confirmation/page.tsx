import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProperty } from "@/data/fixtures";

export const metadata: Metadata = {
  title: "Viewing request saved",
  robots: { index: false, follow: false },
};

export default async function ViewingConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ property?: string; mode?: string }>;
}) {
  const params = await searchParams;
  const property = getProperty(params.property ?? "");
  const demoMode = params.mode === "demo";
  return (
    <section className="container-haven grid min-h-[65vh] place-items-center py-20 text-center">
      <div className="max-w-xl">
        <CheckCircle2 className="text-primary mx-auto size-12" />
        <p className="eyebrow mt-7">Request saved</p>
        <h1 className="mt-3 text-5xl">Your viewing request is in the diary.</h1>
        <p className="text-muted-foreground mt-6 text-lg leading-8">
          {property
            ? `Your request for ${property.title} has been saved.`
            : "Your request has been saved."}{" "}
          {demoMode
            ? "Demo mode is active, so no real message was sent."
            : "You can review the request from your private account."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href={demoMode ? "/properties" : "/account/viewings"}>
              {demoMode ? "Continue exploring" : "View appointments"}
            </Link>
          </Button>
          {!demoMode && (
            <Button variant="outline" asChild>
              <Link href="/properties">Continue exploring</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
