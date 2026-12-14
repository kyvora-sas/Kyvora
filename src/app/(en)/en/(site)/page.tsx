import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("en", "home");

export default function HomePageEn() {
  return <HomeView />;
}
