import type { Metadata } from "next";
import ServicesView from "@/components/pages/ServicesView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("es", "services");

export default function ServicesPageEs() {
  return <ServicesView />;
}
