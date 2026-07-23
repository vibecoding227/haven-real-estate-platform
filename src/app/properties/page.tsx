import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertyExplorer } from "@/components/property-explorer";
import Loading from "@/app/loading";

export const metadata: Metadata = {
  title: "Property search",
  description: "Search fictional homes for sale and rent across Europe.",
};

export default function PropertiesPage() {
  return (
    <Suspense fallback={<Loading />}>
      <PropertyExplorer />
    </Suspense>
  );
}
