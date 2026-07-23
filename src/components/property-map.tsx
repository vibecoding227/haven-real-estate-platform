"use client";

import { useState } from "react";
import Link from "next/link";
import type { Property } from "@/domain/types";
import { formatPrice } from "@/lib/format";

export function PropertyMap({ properties }: { properties: Property[] }) {
  const [selected, setSelected] = useState(properties[0]?.id);
  const selectedProperty = properties.find((item) => item.id === selected);

  return (
    <div className="paper-grid bg-olive-light/35 relative min-h-[520px] overflow-hidden rounded-lg border">
      <div className="absolute inset-0 opacity-50">
        <div className="bg-background/70 absolute top-[14%] left-[-10%] h-8 w-[120%] rotate-6" />
        <div className="bg-background/70 absolute top-[55%] left-[-10%] h-10 w-[120%] -rotate-8" />
        <div className="border-primary/15 absolute top-[8%] left-[20%] h-[110%] w-14 rotate-[18deg] border-x" />
      </div>
      <p className="bg-background/90 text-muted-foreground absolute top-4 left-4 z-10 rounded px-3 py-2 text-xs shadow-sm">
        Interactive portfolio map · approximate positions
      </p>
      {properties.map((property, index) => (
        <button
          type="button"
          key={property.id}
          onClick={() => setSelected(property.id)}
          className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white px-2.5 py-1 text-xs font-bold shadow-md transition-transform hover:scale-110 ${
            selected === property.id
              ? "bg-foreground text-background scale-110"
              : "bg-primary text-primary-foreground"
          }`}
          style={{
            left: `${property.mapPosition.x}%`,
            top: `${property.mapPosition.y}%`,
          }}
          aria-label={`Select ${property.title}, marker ${index + 1}`}
        >
          {index + 1}
        </button>
      ))}
      {selectedProperty && (
        <Link
          href={`/properties/${selectedProperty.slug}`}
          className="bg-background absolute right-4 bottom-4 left-4 z-20 rounded-lg border p-4 shadow-xl sm:left-auto sm:w-80"
        >
          <p className="text-muted-foreground text-xs">
            {selectedProperty.city} · {selectedProperty.propertyType}
          </p>
          <h3 className="mt-1 text-xl">{selectedProperty.title}</h3>
          <p className="mt-2 text-sm font-semibold">
            {formatPrice(selectedProperty.price, selectedProperty.intent)}
          </p>
        </Link>
      )}
    </div>
  );
}
