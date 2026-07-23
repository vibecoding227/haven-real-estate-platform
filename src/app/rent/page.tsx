import type { Metadata } from "next";
import { IntentLanding } from "@/components/intent-landing";

export const metadata: Metadata = {
  title: "Homes to rent",
  description: "Explore fictional European homes to rent with Haven.",
};

export default function RentPage() {
  return <IntentLanding intent="rent" />;
}
