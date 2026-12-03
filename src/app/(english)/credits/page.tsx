import type { Metadata } from "next";
import { CreditsView } from "@/views/CreditsView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  path: "/credits",
  title: ui.en.credits.title,
  description: ui.en.credits.intro,
});

export default function EnglishCreditsPage() {
  return <CreditsView locale="en" />;
}
