import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { neighbourhoods } from "@/data/fixtures";

export const metadata: Metadata = {
  title: "Neighbourhood guides",
  description: "Explore fictional Haven neighbourhood guides across Europe.",
};

export default function NeighbourhoodsPage() {
  return (
    <div className="container-haven py-16">
      <div className="max-w-3xl">
        <p className="eyebrow">Neighbourhood guides</p>
        <h1 className="mt-4 text-6xl leading-none">
          Choose the life around the home.
        </h1>
        <p className="text-muted-foreground mt-6 text-lg leading-8">
          Architecture is only part of the story. Explore six fictional guides
          to the rituals, streets and local character that shape everyday life.
        </p>
      </div>
      <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {neighbourhoods.map((item) => (
          <Link
            key={item.id}
            href={`/neighbourhoods/${item.slug}`}
            className="group"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={item.image}
                alt={`${item.name} neighbourhood`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-[1.025]"
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-muted-foreground text-sm">
                  {item.city}, {item.country}
                </p>
                <h2 className="mt-1 text-3xl">{item.name}</h2>
                <p className="text-muted-foreground mt-3 leading-7">
                  {item.tagline}
                </p>
              </div>
              <ArrowUpRight className="mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
