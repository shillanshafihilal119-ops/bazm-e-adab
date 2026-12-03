import type { Metadata } from "next";
import { ContactView } from "@/views/ContactView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "ur",
  path: "/contact",
  title: ui.ur.contactPage.hero.title,
  description: ui.ur.contactPage.hero.intro,
});

export default function UrduContactPage() {
  return <ContactView locale="ur" />;
}
