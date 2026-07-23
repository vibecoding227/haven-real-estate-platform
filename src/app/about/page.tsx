import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "The fictional thinking and design principles behind Haven.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-haven grid gap-12 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">About Haven</p>
          <h1 className="mt-4 text-6xl leading-none">
            A more thoughtful way to discover home.
          </h1>
          <p className="text-muted-foreground mt-7 max-w-xl text-lg leading-8">
            Haven is a fictional portfolio product built around a simple idea:
            property search should combine useful technology, editorial
            restraint and genuinely human guidance.
          </p>
        </div>
        <div className="relative min-h-[560px] overflow-hidden rounded-lg">
          <Image
            src="/images/properties/home-10.jpg"
            alt="Thoughtfully designed European interior"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>
      <section className="bg-foreground text-background py-20">
        <div className="container-haven grid gap-10 md:grid-cols-3">
          {[
            [
              "Curate, don't overwhelm",
              "A focused collection with the detail needed to make confident comparisons.",
            ],
            [
              "Design for real decisions",
              "Beautiful presentation supported by filters, context and accessible interaction.",
            ],
            [
              "Be clear about the demo",
              "Every listing, advisor and action is transparently fictional and browser-local.",
            ],
          ].map(([title, text], index) => (
            <article key={title} className="border-background/20 border-t pt-6">
              <span className="text-background/45 text-sm">0{index + 1}</span>
              <h2 className="mt-5 text-3xl">{title}</h2>
              <p className="text-background/65 mt-4 leading-7">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="container-haven py-20 text-center">
        <p className="eyebrow">Explore the work</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-5xl">
          See how Haven turns an ambitious brief into a coherent product.
        </h2>
        <Button className="mt-8" size="lg" asChild>
          <Link href="/properties">
            Explore the collection <ArrowRight />
          </Link>
        </Button>
      </section>
    </>
  );
}
