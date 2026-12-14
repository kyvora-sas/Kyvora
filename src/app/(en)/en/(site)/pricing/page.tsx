import type { Metadata } from "next";
import PricingView from "@/components/pages/PricingView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("en", "pricing");

export default function PricingPageEn() {
  return <PricingView />;
}
