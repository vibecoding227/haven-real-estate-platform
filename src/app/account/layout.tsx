import type { Metadata } from "next";
import Link from "next/link";
import { DemoBanner } from "@/components/demo-banner";

export const metadata: Metadata = {
  title: { default: "Customer account demo", template: "%s | Haven account" },
  robots: { index: false, follow: false },
};

const navigation = [
  ["/account", "Overview"],
  ["/account/saved", "Saved homes"],
  ["/account/viewings", "Viewings"],
];

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container-haven py-12">
      <DemoBanner area="Customer account" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside>
          <p className="eyebrow">Alex Morgan</p>
          <nav
            className="mt-5 flex gap-2 overflow-x-auto lg:grid"
            aria-label="Account navigation"
          >
            {navigation.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="hover:bg-secondary rounded-md px-3 py-2.5 text-sm font-medium whitespace-nowrap"
              >
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
