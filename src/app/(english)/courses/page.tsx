import type { Metadata } from "next";
import { CoursesView } from "@/views/CoursesView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  path: "/courses",
  title: ui.en.coursesPage.hero.title,
  description: ui.en.coursesPage.hero.intro,
});

export default function EnglishCoursesPage() {
  return <CoursesView locale="en" />;
}
