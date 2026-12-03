import type { Metadata } from "next";
import { CoursesView } from "@/views/CoursesView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "ur",
  path: "/courses",
  title: ui.ur.coursesPage.hero.title,
  description: ui.ur.coursesPage.hero.intro,
});

export default function UrduCoursesPage() {
  return <CoursesView locale="ur" />;
}
