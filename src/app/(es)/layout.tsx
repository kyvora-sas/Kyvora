import type { Metadata } from "next";
import RootDocument from "@/components/layout/RootDocument";
import { buildRootMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRootMetadata("es");

export default function SpanishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="es">{children}</RootDocument>;
}
