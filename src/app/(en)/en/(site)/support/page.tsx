import type { Metadata } from "next";
import SupportView from "@/components/pages/SupportView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("en", "support");

export default function SupportPageEn() {
  return <SupportView />;
}
