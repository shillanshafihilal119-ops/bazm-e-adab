import type { Metadata } from "next";
import { JournalView } from "@/views/JournalView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  path: "/journal",
  title: ui.en.journalPage.hero.title,
  description: ui.en.journalPage.hero.intro,
});

export default function EnglishJournalPage() {
  return <JournalView locale="en" />;
}
