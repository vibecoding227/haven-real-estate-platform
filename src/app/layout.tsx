import type { Metadata } from "next";
import { CustomerProvider } from "@/components/customer-provider";
import { DemoProvider } from "@/components/demo-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Haven — Exceptional homes across Europe",
    template: "%s | Haven",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Haven — Exceptional homes across Europe",
    description: siteConfig.description,
    type: "website",
    images: ["/images/properties/home-01.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haven — Exceptional homes across Europe",
    description: siteConfig.description,
    images: ["/images/properties/home-01.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabaseConfigured = isSupabaseConfigured();
  return (
    <html lang="en">
      <body>
        <DemoProvider>
          <CustomerProvider supabaseConfigured={supabaseConfigured}>
            <a
              href="#main-content"
              className="bg-primary text-primary-foreground fixed top-2 left-2 z-[100] -translate-y-20 rounded-md px-4 py-2 transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main-content" className="min-h-[65vh]">
              {children}
            </main>
            <SiteFooter />
            <Toaster richColors position="top-right" />
          </CustomerProvider>
        </DemoProvider>
      </body>
    </html>
  );
}
