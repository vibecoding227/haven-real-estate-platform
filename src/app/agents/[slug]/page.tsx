import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { agents, getAgent, properties } from "@/data/fixtures";
import { PropertyCard } from "@/components/property-card";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const agent = getAgent((await params).slug);
  return agent ? { title: agent.name, description: agent.bio } : {};
}

export default async function AgentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const agent = getAgent((await params).slug);
  if (!agent) notFound();
  const listings = properties.filter(
    (property) => property.agentId === agent.id,
  );
  return (
    <>
      <section className="bg-secondary/60">
        <div className="container-haven grid gap-10 py-16 lg:grid-cols-[20rem_1fr] lg:items-center">
          <div className="bg-background text-primary grid aspect-square place-items-center rounded-lg border">
            <span className="font-heading text-8xl">{agent.initials}</span>
          </div>
          <div>
            <p className="eyebrow">{agent.role}</p>
            <h1 className="mt-4 text-6xl">{agent.name}</h1>
            <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-8">
              {agent.bio}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <a href={`mailto:${agent.email}`}>
                  <Mail />
                  Email {agent.name.split(" ")[0]}
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={`tel:${agent.phone.replace(/\s/g, "")}`}>
                  <Phone />
                  {agent.phone}
                </a>
              </Button>
            </div>
            <p className="text-muted-foreground mt-5 flex items-center gap-2 text-sm">
              <MapPin className="size-4" />
              Based in {agent.city} · {agent.languages.join(", ")}
            </p>
          </div>
        </div>
      </section>
      <section className="container-haven py-20">
        <p className="eyebrow">Current collection</p>
        <h2 className="mt-3 text-4xl">
          Homes represented by {agent.name.split(" ")[0]}
        </h2>
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </>
  );
}
