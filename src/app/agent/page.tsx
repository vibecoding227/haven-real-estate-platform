import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Eye,
  Home,
  MessageSquareText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AgentDashboardPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow">Thursday overview</p>
          <h1 className="mt-3 text-5xl">Good afternoon, Elise.</h1>
          <p className="text-muted-foreground mt-3">
            A concise view of fictional portfolio activity.
          </p>
        </div>
        <Button asChild>
          <Link href="/agent/listings/new">
            Add a property <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          [Home, "5", "Active listings", "+1 this month"],
          [Eye, "1,284", "Listing views", "+18%"],
          [MessageSquareText, "14", "Open enquiries", "4 new"],
          [CalendarDays, "6", "Viewings", "Next 7 days"],
        ].map(([Icon, value, label, note]) => {
          const ItemIcon = Icon as typeof Home;
          return (
            <article
              key={String(label)}
              className="bg-card rounded-lg border p-5"
            >
              <ItemIcon className="text-primary size-5" />
              <p className="font-heading mt-6 text-4xl">{String(value)}</p>
              <p className="mt-1 text-sm font-semibold">{String(label)}</p>
              <p className="text-muted-foreground mt-2 text-xs">
                {String(note)}
              </p>
            </article>
          );
        })}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <section className="bg-card rounded-lg border p-6">
          <div className="flex items-center justify-between gap-5">
            <div>
              <p className="eyebrow">Performance</p>
              <h2 className="mt-2 text-3xl">Listing interest</h2>
            </div>
            <span className="text-muted-foreground text-xs">Last 6 weeks</span>
          </div>
          <div
            className="mt-8 flex h-52 items-end gap-4 border-b border-l px-3"
            role="img"
            aria-label="Bar chart showing listing interest increasing over six weeks"
          >
            {[38, 52, 46, 68, 76, 88].map((height, index) => (
              <div
                key={index}
                className="flex flex-1 flex-col items-center justify-end gap-2"
              >
                <div
                  className="bg-primary hover:bg-primary/85 w-full max-w-12 rounded-t transition-colors"
                  style={{ height: `${height}%` }}
                />
                <span className="text-muted-foreground text-[10px]">
                  W{index + 1}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-card rounded-lg border p-6">
          <p className="eyebrow">Upcoming</p>
          <h2 className="mt-2 text-3xl">Viewing requests</h2>
          <div className="mt-6 grid gap-4">
            {[
              ["10:30", "Willow Court Residence", "Jordan Lee"],
              ["14:00", "Parkview Penthouse", "Maya Silva"],
              ["16:15", "Avenue Pasteur House", "Thomas Beck"],
            ].map(([time, property, person]) => (
              <div key={time} className="border-t pt-4">
                <p className="text-primary text-xs font-semibold">{time}</p>
                <p className="mt-1 text-sm font-semibold">{property}</p>
                <p className="text-muted-foreground text-xs">{person}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
