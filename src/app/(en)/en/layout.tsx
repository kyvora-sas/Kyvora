import type { Metadata } from "next";
import RootDocument from "@/components/layout/RootDocument";
import { buildRootMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRootMetadata("en");

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
