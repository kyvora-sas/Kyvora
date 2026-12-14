import type { Metadata } from "next";
import LabView from "@/components/pages/LabView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("en", "lab");

export default function LabPageEn() {
  return <LabView />;
}
