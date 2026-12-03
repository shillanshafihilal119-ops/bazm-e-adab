import type { Metadata } from "next";
import { CreditsView } from "@/views/CreditsView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "ur",
  path: "/credits",
  title: ui.ur.credits.title,
  description: ui.ur.credits.intro,
});

export default function UrduCreditsPage() {
  return <CreditsView locale="ur" />;
}
