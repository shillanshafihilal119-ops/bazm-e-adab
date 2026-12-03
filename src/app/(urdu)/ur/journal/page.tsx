import type { Metadata } from "next";
import { JournalView } from "@/views/JournalView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "ur",
  path: "/journal",
  title: ui.ur.journalPage.hero.title,
  description: ui.ur.journalPage.hero.intro,
});

export default function UrduJournalPage() {
  return <JournalView locale="ur" />;
}
