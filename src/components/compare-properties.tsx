"use client";

import Image from "next/image";
import Link from "next/link";
import { Scale } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/fixtures";
import {
  formatPrice,
  monthlyMortgage,
  pricePerSquareMetre,
} from "@/lib/format";

export function CompareProperties() {
  const { compared, hydrated, toggleCompared } = useDemo();
  const matches = properties.filter((property) =>
    compared.includes(property.id),
  );

  if (!hydrated)
    return <div className="min-h-72" aria-label="Loading comparison" />;
  if (!matches.length)
    return (
      <div className="bg-card grid min-h-96 place-items-center rounded-lg border p-8 text-center">
        <div>
          <Scale className="text-primary mx-auto size-9" />
          <h2 className="mt-5 text-4xl">Compare the details that matter.</h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-md">
            Add up to three properties to see price, space, energy and estimated
            mortgage side by side.
          </p>
          <Button className="mt-7" asChild>
            <Link href="/properties">Find homes to compare</Link>
          </Button>
        </div>
      </div>
    );

  const rows = [
    [
      "Price",
      (id: string) => {
        const p = matches.find((item) => item.id === id)!;
        return formatPrice(p.price, p.intent);
      },
    ],
    [
      "Floor area",
      (id: string) => `${matches.find((item) => item.id === id)!.area} m²`,
    ],
    [
      "Price / m²",
      (id: string) => {
        const p = matches.find((item) => item.id === id)!;
        return p.intent === "buy"
          ? `€${pricePerSquareMetre(p.price, p.area).toLocaleString()}`
          : "—";
      },
    ],
    [
      "Bedrooms",
      (id: string) => matches.find((item) => item.id === id)!.bedrooms,
    ],
    [
      "Bathrooms",
      (id: string) => matches.find((item) => item.id === id)!.bathrooms,
    ],
    [
      "Property type",
      (id: string) => matches.find((item) => item.id === id)!.propertyType,
    ],
    [
      "Energy rating",
      (id: string) => matches.find((item) => item.id === id)!.energyRating,
    ],
    [
      "Key amenities",
      (id: string) =>
        matches
          .find((item) => item.id === id)!
          .amenities.slice(0, 3)
          .join(", "),
    ],
    [
      "Est. mortgage",
      (id: string) => {
        const p = matches.find((item) => item.id === id)!;
        return p.intent === "buy"
          ? `€${monthlyMortgage(p.price).toLocaleString()} / month`
          : "Not applicable";
      },
    ],
  ] as const;

  return (
    <div className="bg-card overflow-x-auto rounded-lg border">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <caption className="sr-only">
          Comparison of selected Haven properties
        </caption>
        <thead>
          <tr>
            <th className="bg-secondary/60 sticky left-0 z-10 w-44 p-5 align-bottom">
              Property
            </th>
            {matches.map((property) => (
              <th
                key={property.id}
                className="min-w-56 border-l p-4 font-normal"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src={property.images[0].src}
                    alt={property.images[0].alt}
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
                <Link
                  href={`/properties/${property.slug}`}
                  className="font-heading mt-4 block text-2xl"
                >
                  {property.title}
                </Link>
                <p className="text-muted-foreground mt-1 text-sm">
                  {property.city}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-3 -ml-3"
                  onClick={() => toggleCompared(property.id)}
                >
                  Remove
                </Button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-t">
              <th className="bg-secondary/60 sticky left-0 z-10 p-5 text-sm">
                {label}
              </th>
              {matches.map((property) => (
                <td key={property.id} className="border-l p-5 text-sm">
                  {String(value(property.id))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
