import type { Metadata } from "next";
import { SavedProperties } from "@/components/saved-properties";

export const metadata: Metadata = {
  title: "Saved homes",
  robots: { index: false, follow: false },
};

export default function SavedPage() {
  return (
    <div className="container-haven py-14">
      <p className="eyebrow">Your shortlist</p>
      <h1 className="mt-3 text-5xl">Saved homes</h1>
      <p className="text-muted-foreground mt-4 max-w-2xl">
        Saved locally in this browser for portfolio demonstration purposes.
      </p>
      <div className="mt-12">
        <SavedProperties />
      </div>
    </div>
  );
}
