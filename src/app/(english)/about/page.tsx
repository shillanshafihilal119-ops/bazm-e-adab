import type { Metadata } from "next";
import { AboutView } from "@/views/AboutView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  path: "/about",
  title: ui.en.about.hero.title,
  description: ui.en.about.hero.intro,
});

export default function EnglishAboutPage() {
  return <AboutView locale="en" />;
}
