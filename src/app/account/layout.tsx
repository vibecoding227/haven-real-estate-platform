import type { Metadata } from "next";
import Link from "next/link";
import { signOutAction } from "@/app/auth-actions";
import { Button } from "@/components/ui/button";
import { requireCustomer } from "@/lib/customer-data";

export const metadata: Metadata = {
  title: { default: "Customer account demo", template: "%s | Haven account" },
  robots: { index: false, follow: false },
};

const navigation = [
  ["/account", "Overview"],
  ["/account/saved", "Saved homes"],
  ["/account/viewings", "Viewings"],
];

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { supabase, userId, email } = await requireCustomer("/account");
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", userId)
    .maybeSingle();
  const accountName = profile?.full_name || email || "Haven customer";

  return (
    <div className="container-haven py-12">
      <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside>
          <p className="eyebrow">{accountName}</p>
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
          <form action={signOutAction} className="mt-6">
            <Button type="submit" variant="outline" className="w-full">
              Sign out
            </Button>
          </form>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
