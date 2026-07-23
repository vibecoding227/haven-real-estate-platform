import Link from "next/link";
import { Heart } from "lucide-react";
import { PropertyCard } from "@/components/property-card";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/fixtures";
import { getSavedPropertyIds } from "@/lib/customer-data";

export default async function AccountSavedPage() {
  const savedPropertyIds = await getSavedPropertyIds();
  const savedProperties = savedPropertyIds
    .map((id) => properties.find((property) => property.id === id))
    .filter((property) => property !== undefined);

  return (
    <>
      <p className="eyebrow">Your shortlist</p>
      <h1 className="mt-3 text-5xl">Saved homes</h1>
      <p className="text-muted-foreground mt-4">
        Synchronized securely with your Haven account.
      </p>
      <div className="mt-10">
        {savedProperties.length ? (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-card grid min-h-80 place-items-center rounded-lg border p-8 text-center">
            <div>
              <Heart className="text-primary mx-auto size-9" />
              <h2 className="mt-5 text-3xl">Your shortlist starts here.</h2>
              <p className="text-muted-foreground mt-3">
                Save homes as you browse and they will appear here.
              </p>
              <Button className="mt-6" asChild>
                <Link href="/properties">Browse homes</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
