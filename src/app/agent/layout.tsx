import type { Metadata } from "next";
import Link from "next/link";
import { DemoBanner } from "@/components/demo-banner";

export const metadata: Metadata = {
  title: { default: "Agent dashboard demo", template: "%s | Haven agent" },
  robots: { index: false, follow: false },
};

const navigation = [
  ["/agent", "Overview"],
  ["/agent/listings", "Listings"],
  ["/agent/listings/new", "Add property"],
  ["/agent/leads", "Leads"],
];

export default function AgentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-secondary/35 min-h-[75vh] py-8">
      <div className="container-haven">
        <DemoBanner area="Agent dashboard" />
        <div className="mt-7 grid min-w-0 gap-7 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <aside className="bg-foreground text-background h-fit max-w-full min-w-0 rounded-lg p-5">
            <p className="font-heading text-2xl">Haven / Agent</p>
            <p className="text-background/55 mt-1 text-xs">
              Elise Weber · Demo profile
            </p>
            <nav
              className="mt-7 flex max-w-full gap-2 overflow-x-auto lg:grid"
              aria-label="Agent dashboard"
            >
              {navigation.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="hover:bg-background/10 rounded-md px-3 py-2.5 text-sm whitespace-nowrap"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
