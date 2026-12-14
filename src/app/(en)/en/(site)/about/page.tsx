import type { Metadata } from "next";
import AboutView from "@/components/pages/AboutView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("en", "about");

export default function AboutPageEn() {
  return <AboutView />;
}
