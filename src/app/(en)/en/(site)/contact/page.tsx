import type { Metadata } from "next";
import ContactView from "@/components/pages/ContactView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("en", "contact");

export default function ContactPageEn() {
  return <ContactView />;
}
