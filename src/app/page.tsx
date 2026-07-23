import Image from "next/image";
import Link from "next/link";
import { ArrowRight, KeyRound, SearchCheck, ShieldCheck } from "lucide-react";
import { HeroSearch } from "@/components/hero-search";
import { PropertyCard } from "@/components/property-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { agents, neighbourhoods, properties } from "@/data/fixtures";

export default function Home() {
  const featured = properties
    .filter((property) => property.featured)
    .slice(0, 3);

  return (
    <>
      <section className="bg-foreground text-background relative min-h-[780px] overflow-hidden">
        <Image
          src="/images/properties/home-08.jpg"
          alt="Modern villa set among trees"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="container-haven relative z-10 flex min-h-[780px] flex-col justify-center py-20">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold tracking-[0.22em] uppercase">
              Exceptional homes across Europe
            </p>
            <h1 className="mt-5 max-w-3xl text-6xl leading-[0.96] tracking-[-0.035em] sm:text-7xl lg:text-[6.5rem]">
              Find a place that feels entirely yours.
            </h1>
            <p className="text-background/80 mt-7 max-w-xl text-lg leading-8">
              Thoughtfully selected city homes, coastal retreats and character
              properties, guided by advisors who understand how you want to
              live.
            </p>
          </div>
          <div className="mt-12 max-w-5xl">
            <HeroSearch />
          </div>
        </div>
      </section>

      <section className="container-haven py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured collection"
            title="Homes with a distinct point of view."
            description="A considered edit of architecture, light and location from across our fictional European portfolio."
          />
          <Button variant="outline" asChild>
            <Link href="/properties">
              View all homes <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              priority={index < 2}
            />
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-24">
        <div className="container-haven">
          <SectionHeading
            eyebrow="Neighbourhood notes"
            title="Start with the life you want to live."
            description="Local character matters as much as the home itself. Explore three places where everyday rituals feel especially rewarding."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {neighbourhoods.slice(0, 3).map((item, index) => (
              <Link
                key={item.id}
                href={`/neighbourhoods/${item.slug}`}
                className={`group relative overflow-hidden rounded-lg ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <div
                  className={
                    index === 0
                      ? "aspect-[4/3] md:aspect-auto md:h-full"
                      : "aspect-[4/3]"
                  }
                >
                  <Image
                    src={item.image}
                    alt={`${item.name} neighbourhood atmosphere`}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 768px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover transition duration-500 group-hover:scale-[1.025]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                    <p className="text-xs font-semibold tracking-wider uppercase">
                      {item.city}
                    </p>
                    <h3 className="mt-1 text-3xl">{item.name}</h3>
                    <p className="mt-2 max-w-md text-sm text-white/75">
                      {item.tagline}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-haven grid gap-14 py-24 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="The Haven experience"
            title="Property search, made more considered."
            description="Haven pairs careful curation with useful tools and human guidance, so the path from first search to first viewing feels calm and clear."
          />
          <div className="mt-10 grid gap-7">
            {[
              [
                SearchCheck,
                "A sharper search",
                "Practical filters, honest information and a focused collection.",
              ],
              [
                ShieldCheck,
                "Clear at every step",
                "Useful context and transparent demonstration states—never empty claims.",
              ],
              [
                KeyRound,
                "Guidance that feels personal",
                "Meet fictional advisors with genuine local specialisms.",
              ],
            ].map(([Icon, title, text]) => {
              const ItemIcon = Icon as typeof SearchCheck;
              return (
                <div key={String(title)} className="flex gap-4">
                  <span className="bg-olive-light grid size-11 shrink-0 place-items-center rounded-full">
                    <ItemIcon className="text-primary size-5" />
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-semibold">
                      {String(title)}
                    </h3>
                    <p className="text-muted-foreground mt-1 leading-7">
                      {String(text)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-lg">
          <Image
            src="/images/properties/home-06.jpg"
            alt="Warm, refined interior detail"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-20">
        <div className="container-haven grid gap-10 md:grid-cols-4">
          {[
            ["18", "Curated homes"],
            ["6", "European cities"],
            ["4", "Local advisors"],
            ["100%", "Fictional demo data"],
          ].map(([number, label]) => (
            <div
              key={label}
              className="border-primary-foreground/20 border-l pl-5"
            >
              <p className="font-heading text-5xl">{number}</p>
              <p className="text-primary-foreground/70 mt-2 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-haven py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our advisors"
            title="Local knowledge, quietly delivered."
          />
          <Button variant="outline" asChild>
            <Link href="/agents">
              Meet the team <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <Link
              key={agent.id}
              href={`/agents/${agent.slug}`}
              className="group border-t pt-5"
            >
              <div className="bg-secondary text-primary grid aspect-[4/3] place-items-center rounded-lg">
                <span className="font-heading text-6xl">{agent.initials}</span>
              </div>
              <h3 className="mt-5 text-2xl">{agent.name}</h3>
              <p className="text-muted-foreground mt-1 text-sm">{agent.role}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary/55 py-24">
        <div className="container-haven grid gap-14 lg:grid-cols-2 lg:items-center">
          <blockquote>
            <p className="font-heading text-4xl leading-tight sm:text-5xl">
              “The most useful property experiences make complexity feel
              beautifully simple.”
            </p>
            <footer className="text-muted-foreground mt-6 text-sm">
              Fictional Haven client principle
            </footer>
          </blockquote>
          <div className="bg-card rounded-lg border p-8 sm:p-12">
            <p className="eyebrow">Begin your search</p>
            <h2 className="mt-3 text-4xl">
              A remarkable home could be closer than you think.
            </h2>
            <p className="text-muted-foreground mt-5 leading-7">
              Explore our curated demonstration collection, save favourites and
              compare the details that matter.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/properties">
                Explore all homes <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
