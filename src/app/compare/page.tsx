import type { Metadata } from "next";
import { CompareProperties } from "@/components/compare-properties";

export const metadata: Metadata = {
  title: "Compare homes",
  robots: { index: false, follow: false },
};

export default function ComparePage() {
  return (
    <div className="container-haven py-14">
      <p className="eyebrow">Side by side</p>
      <h1 className="mt-3 text-5xl">Compare homes</h1>
      <p className="text-muted-foreground mt-4 max-w-2xl">
        Compare up to three fictional properties. Selections stay in this
        browser until you remove or reset them.
      </p>
      <div className="mt-12">
        <CompareProperties />
      </div>
    </div>
  );
}
