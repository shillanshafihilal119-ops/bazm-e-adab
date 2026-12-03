import type { Metadata } from "next";
import { DepartmentsView } from "@/views/DepartmentsView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "en",
  path: "/departments",
  title: ui.en.departmentsPage.hero.title,
  description: ui.en.departmentsPage.hero.intro,
});

export default function EnglishDepartmentsPage() {
  return <DepartmentsView locale="en" />;
}
