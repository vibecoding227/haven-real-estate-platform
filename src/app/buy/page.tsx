import type { Metadata } from "next";
import { IntentLanding } from "@/components/intent-landing";

export const metadata: Metadata = {
  title: "Homes to buy",
  description: "Explore fictional European homes for sale with Haven.",
};

export default function BuyPage() {
  return <IntentLanding intent="buy" />;
}
