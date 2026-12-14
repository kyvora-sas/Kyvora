import type { Metadata } from "next";
import AboutView from "@/components/pages/AboutView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("es", "about");

export default function AboutPageEs() {
  return <AboutView />;
}
