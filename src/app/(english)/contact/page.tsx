import type { Metadata } from "next";
import { ContactView } from "@/views/ContactView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  path: "/contact",
  title: ui.en.contactPage.hero.title,
  description: ui.en.contactPage.hero.intro,
});

export default function EnglishContactPage() {
  return <ContactView locale="en" />;
}
