import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, MoveUpRight, Ruler } from "lucide-react";
import type { Property } from "@/domain/types";
import { formatPrice } from "@/lib/format";
import { PropertyActions } from "@/components/property-actions";

export function PropertyCard({
  property,
  priority = false,
}: {
  property: Property;
  priority?: boolean;
}) {
  return (
    <article className="group min-w-0">
      <div className="bg-muted relative aspect-[4/3] overflow-hidden rounded-lg">
        <Image
          src={property.images[0].src}
          alt={property.images[0].alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.025]"
        />
        <span className="bg-background/92 absolute top-4 left-4 rounded px-2.5 py-1 text-xs font-semibold">
          {property.status}
        </span>
        <PropertyActions
          id={property.id}
          compact
          className="absolute top-3 right-3"
        />
      </div>
      <div className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-muted-foreground text-sm">
              {property.city}, {property.country}
            </p>
            <h3 className="mt-1 text-[1.55rem] leading-tight">
              <Link
                href={`/properties/${property.slug}`}
                className="after:absolute"
              >
                {property.title}
              </Link>
            </h3>
          </div>
          <MoveUpRight className="mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="mt-3 text-lg font-semibold">
          {formatPrice(property.price, property.intent)}
        </p>
        <dl className="text-muted-foreground mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm">
          <div className="flex items-center gap-1.5">
            <BedDouble className="size-4" />
            <dt className="sr-only">Bedrooms</dt>
            <dd>{property.bedrooms} beds</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="size-4" />
            <dt className="sr-only">Bathrooms</dt>
            <dd>{property.bathrooms} baths</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Ruler className="size-4" />
            <dt className="sr-only">Floor area</dt>
            <dd>{property.area} m²</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
