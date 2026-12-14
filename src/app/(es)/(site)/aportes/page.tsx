import type { Metadata } from "next";
import SupportView from "@/components/pages/SupportView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("es", "support");

export default function SupportPageEs() {
  return <SupportView />;
}
