import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Languages, MapPin } from "lucide-react";
import { agents, properties } from "@/data/fixtures";

export const metadata: Metadata = {
  title: "Property advisors",
  description: "Meet Haven's fictional local property advisors across Europe.",
};

export default function AgentsPage() {
  return (
    <div className="container-haven py-16">
      <div className="max-w-3xl">
        <p className="eyebrow">Our advisors</p>
        <h1 className="mt-4 text-6xl leading-none">
          Expertise that starts with listening.
        </h1>
        <p className="text-muted-foreground mt-6 text-lg leading-8">
          A fictional team with local knowledge, practical judgement and a
          shared belief that finding a home should feel personal.
        </p>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {agents.map((agent) => {
          const listingCount = properties.filter(
            (property) => property.agentId === agent.id,
          ).length;
          return (
            <Link
              key={agent.id}
              href={`/agents/${agent.slug}`}
              className="group bg-card grid gap-7 rounded-lg border p-7 sm:grid-cols-[9rem_1fr]"
            >
              <div className="bg-secondary text-primary grid aspect-square place-items-center rounded-lg">
                <span className="font-heading text-5xl">{agent.initials}</span>
              </div>
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl">{agent.name}</h2>
                    <p className="text-muted-foreground mt-1 text-sm">
                      {agent.role}
                    </p>
                  </div>
                  <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="text-muted-foreground mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-4" />
                    {agent.city}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Languages className="size-4" />
                    {agent.languages.length} languages
                  </span>
                </div>
                <p className="mt-5 text-sm font-semibold">
                  {listingCount} current fictional listings
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
