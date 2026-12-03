import type { Metadata } from "next";
import { AboutView } from "@/views/AboutView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "ur",
  path: "/about",
  title: ui.ur.about.hero.title,
  description: ui.ur.about.hero.intro,
});

export default function UrduAboutPage() {
  return <AboutView locale="ur" />;
}
