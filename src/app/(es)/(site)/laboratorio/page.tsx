import type { Metadata } from "next";
import LabView from "@/components/pages/LabView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("es", "lab");

export default function LabPageEs() {
  return <LabView />;
}
