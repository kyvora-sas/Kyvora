import type { Metadata } from "next";
import ServicesView from "@/components/pages/ServicesView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("en", "services");

export default function ServicesPageEn() {
  return <ServicesView />;
}
