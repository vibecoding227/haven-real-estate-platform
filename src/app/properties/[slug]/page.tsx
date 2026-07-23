import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bath,
  BedDouble,
  Check,
  Leaf,
  MapPin,
  Ruler,
  SquareStack,
} from "lucide-react";
import {
  agents,
  getAgent,
  getNeighbourhood,
  getProperty,
  properties,
} from "@/data/fixtures";
import { PropertyGallery } from "@/components/property-gallery";
import { PropertyActions } from "@/components/property-actions";
import { MortgageCalculator } from "@/components/mortgage-calculator";
import { ViewingForm } from "@/components/viewing-form";
import { PropertyCard } from "@/components/property-card";
import { RecentTracker } from "@/components/recent-tracker";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const property = getProperty((await params).slug);
  if (!property) return {};
  return {
    title: property.title,
    description: `${property.bedrooms}-bedroom ${property.propertyType.toLowerCase()} in ${property.city}. Fictional Haven portfolio listing.`,
    openGraph: { images: [property.images[0].src] },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const property = getProperty((await params).slug);
  if (!property) notFound();
  const agent = getAgent(property.agentId) ?? agents[0];
  const neighbourhood = getNeighbourhood(property.neighbourhoodId);
  const similar = properties
    .filter(
      (item) =>
        item.id !== property.id &&
        (item.city === property.city ||
          item.propertyType === property.propertyType),
    )
    .slice(0, 3);

  return (
    <>
      <RecentTracker id={property.id} />
      <div className="container-haven pt-8">
        <nav
          aria-label="Breadcrumb"
          className="text-muted-foreground mb-6 text-sm"
        >
          <Link href="/properties" className="hover:text-foreground">
            Properties
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{property.city}</span>
          <span aria-hidden="true"> / </span>
          <span className="text-foreground">{property.title}</span>
        </nav>
        <PropertyGallery images={property.images} title={property.title} />
      </div>

      <div className="container-haven grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-6 border-b pb-10">
            <div>
              <p className="text-muted-foreground flex items-center gap-2 text-sm">
                <MapPin className="size-4" /> {property.address},{" "}
                {property.city}
              </p>
              <h1 className="mt-3 text-5xl leading-none">{property.title}</h1>
              <p className="mt-5 text-2xl font-semibold">
                {formatPrice(property.price, property.intent)}
              </p>
            </div>
            <PropertyActions id={property.id} />
          </div>
          <dl className="grid grid-cols-2 gap-5 border-b py-8 sm:grid-cols-4">
            {[
              [BedDouble, "Bedrooms", property.bedrooms],
              [Bath, "Bathrooms", property.bathrooms],
              [Ruler, "Floor area", `${property.area} m²`],
              [SquareStack, "Property type", property.propertyType],
            ].map(([Icon, label, value]) => {
              const ItemIcon = Icon as typeof BedDouble;
              return (
                <div key={String(label)}>
                  <dt className="text-muted-foreground flex items-center gap-2 text-xs tracking-wider uppercase">
                    <ItemIcon className="size-4" />
                    {String(label)}
                  </dt>
                  <dd className="mt-2 text-lg font-semibold">
                    {String(value)}
                  </dd>
                </div>
              );
            })}
          </dl>

          <section className="border-b py-12">
            <p className="eyebrow">The property</p>
            <h2 className="mt-3 text-4xl">
              Considered spaces, made for living.
            </h2>
            <p className="text-muted-foreground mt-6 max-w-3xl text-lg leading-8">
              {property.description}
            </p>
          </section>

          <section className="border-b py-12">
            <h2 className="text-4xl">Features and amenities</h2>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                ...property.amenities,
                `${property.energyRating} energy rating`,
                `Built in ${property.yearBuilt}`,
                property.furnished ? "Furnished" : "Unfurnished",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="bg-olive-light grid size-7 place-items-center rounded-full">
                    <Check className="text-primary size-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {property.floorPlan && (
            <section className="border-b py-12">
              <p className="eyebrow">Floor plan</p>
              <div className="mt-6 grid gap-8 lg:grid-cols-2">
                <div className="paper-grid bg-secondary/50 grid aspect-[4/3] place-items-center rounded-lg border p-10">
                  <div className="border-primary/50 grid h-full w-full grid-cols-2 border-2">
                    {property.floorPlan.rooms.map((room) => (
                      <div
                        key={room.name}
                        className="border-primary/30 grid place-items-center border p-3 text-center text-sm"
                      >
                        <span>
                          {room.name}
                          <br />
                          <b>{room.area} m²</b>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="text-4xl">{property.floorPlan.label}</h2>
                  <p className="text-muted-foreground mt-5 leading-7">
                    A simplified conceptual plan for this fictional listing.
                    Dimensions are illustrative and should not be used for real
                    decisions.
                  </p>
                </div>
              </div>
            </section>
          )}

          {neighbourhood && (
            <section className="border-b py-12">
              <p className="eyebrow">The neighbourhood</p>
              <h2 className="mt-3 text-4xl">
                {neighbourhood.name}, {neighbourhood.city}
              </h2>
              <p className="text-muted-foreground mt-5 max-w-3xl text-lg leading-8">
                {neighbourhood.description}
              </p>
              <Button variant="outline" className="mt-6" asChild>
                <Link href={`/neighbourhoods/${neighbourhood.slug}`}>
                  Explore the area
                </Link>
              </Button>
            </section>
          )}

          {property.intent === "buy" && (
            <section className="py-12">
              <MortgageCalculator price={property.price} />
            </section>
          )}
        </div>

        <aside>
          <div className="sticky top-26 space-y-5">
            <div className="bg-card rounded-lg border p-6">
              <div className="flex items-center gap-4">
                <span className="bg-secondary text-primary font-heading grid size-14 place-items-center rounded-full text-xl">
                  {agent.initials}
                </span>
                <div>
                  <p className="font-semibold">{agent.name}</p>
                  <p className="text-muted-foreground text-sm">{agent.role}</p>
                </div>
              </div>
              <h2 className="mt-7 text-3xl">Arrange a private viewing.</h2>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                Choose a preferred date and {agent.name.split(" ")[0]} will
                review your fictional request.
              </p>
              <div className="mt-7">
                <ViewingForm
                  propertyId={property.id}
                  propertySlug={property.slug}
                />
              </div>
            </div>
            <div className="bg-olive-light/60 rounded-lg p-5 text-sm">
              <p className="flex items-center gap-2 font-semibold">
                <Leaf className="size-4" /> Energy rating{" "}
                {property.energyRating}
              </p>
              <p className="text-muted-foreground mt-2">
                An illustrative rating for this fictional property.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-secondary/55 py-20">
        <div className="container-haven">
          <p className="eyebrow">You may also like</p>
          <h2 className="mt-3 text-4xl">Similar homes</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {similar.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
