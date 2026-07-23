import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Coffee, Footprints, TrainFront } from "lucide-react";
import { getNeighbourhood, neighbourhoods, properties } from "@/data/fixtures";
import { PropertyCard } from "@/components/property-card";

export function generateStaticParams() {
  return neighbourhoods.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const item = getNeighbourhood((await params).slug);
  return item
    ? {
        title: `${item.name}, ${item.city}`,
        description: item.description,
        openGraph: { images: [item.image] },
      }
    : {};
}

export default async function NeighbourhoodPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = getNeighbourhood((await params).slug);
  if (!item) notFound();
  const listings = properties.filter(
    (property) => property.neighbourhoodId === item.id,
  );
  return (
    <>
      <section className="bg-foreground text-background relative min-h-[650px] overflow-hidden">
        <Image
          src={item.image}
          alt={`${item.name} neighbourhood atmosphere`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
        <div className="container-haven relative z-10 flex min-h-[650px] flex-col justify-end py-16">
          <p className="text-sm font-semibold tracking-[0.18em] uppercase">
            {item.city}, {item.country}
          </p>
          <h1 className="mt-3 text-7xl">{item.name}</h1>
          <p className="text-background/80 mt-5 max-w-2xl text-xl leading-8">
            {item.tagline}
          </p>
        </div>
      </section>
      <section className="container-haven grid gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow">At a glance</p>
          <h2 className="mt-3 text-5xl">
            A neighbourhood with its own rhythm.
          </h2>
          <p className="text-muted-foreground mt-7 max-w-3xl text-lg leading-8">
            {item.description} This fictional guide is designed to demonstrate
            how Haven would pair property details with useful local context.
          </p>
        </div>
        <dl className="bg-secondary/60 grid gap-6 rounded-lg p-7">
          <div className="flex items-center gap-4">
            <Footprints className="text-primary size-6" />
            <div>
              <dt className="text-muted-foreground text-sm">Walkability</dt>
              <dd className="font-semibold">{item.walkability}</dd>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <TrainFront className="text-primary size-6" />
            <div>
              <dt className="text-muted-foreground text-sm">
                City connections
              </dt>
              <dd className="font-semibold">Well connected</dd>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Coffee className="text-primary size-6" />
            <div>
              <dt className="text-muted-foreground text-sm">
                Indicative price
              </dt>
              <dd className="font-semibold">{item.averagePrice}</dd>
            </div>
          </div>
        </dl>
      </section>
      <section className="bg-secondary/45 py-20">
        <div className="container-haven">
          <p className="eyebrow">Homes nearby</p>
          <h2 className="mt-3 text-4xl">Live in {item.name}</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {listings.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
