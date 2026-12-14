import type { Metadata } from "next";
import PricingView from "@/components/pages/PricingView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("es", "pricing");

export default function PricingPageEs() {
  return <PricingView />;
}
