import type { Metadata } from "next";
import { DepartmentsView } from "@/views/DepartmentsView";
import { ui } from "@/content/ui";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  locale: "ur",
  path: "/departments",
  title: ui.ur.departmentsPage.hero.title,
  description: ui.ur.departmentsPage.hero.intro,
});

export default function UrduDepartmentsPage() {
  return <DepartmentsView locale="ur" />;
}
