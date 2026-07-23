import Image from "next/image";
import Link from "next/link";
import type { ListingIntent } from "@/domain/types";
import { properties } from "@/data/fixtures";
import { HeroSearch } from "@/components/hero-search";
import { PropertyCard } from "@/components/property-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function IntentLanding({ intent }: { intent: ListingIntent }) {
  const isBuy = intent === "buy";
  const matches = properties
    .filter((item) => item.intent === intent)
    .slice(0, 3);

  return (
    <>
      <section className="container-haven grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-18">
        <div className="py-8">
          <p className="eyebrow">{isBuy ? "Homes to buy" : "Homes to rent"}</p>
          <h1 className="mt-4 text-6xl leading-[0.98] tracking-tight">
            {isBuy
              ? "A lasting place to call your own."
              : "Live beautifully, for however long."}
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-8">
            {isBuy
              ? "Explore distinctive European homes selected for their architecture, setting and enduring quality."
              : "Discover flexible city homes with considered interiors, useful details and neighbourhood context."}
          </p>
          <div className="mt-10">
            <HeroSearch defaultIntent={intent} />
          </div>
        </div>
        <div className="relative min-h-[560px] overflow-hidden rounded-lg">
          <Image
            src={
              isBuy
                ? "/images/properties/home-01.jpg"
                : "/images/properties/home-05.jpg"
            }
            alt={
              isBuy
                ? "Contemporary European home"
                : "Refined furnished apartment"
            }
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
      </section>
      <section className="container-haven py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected for you"
            title={
              isBuy
                ? "Homes worth putting down roots for."
                : "Move-in-ready, without compromise."
            }
          />
          <Button variant="outline" asChild>
            <Link href={`/properties?intent=${intent}`}>
              See every listing <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {matches.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </>
  );
}
