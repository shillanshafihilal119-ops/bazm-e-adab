import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/content/courses";
import { CourseDetailView } from "@/views/CourseDetailView";
import { buildMetadata } from "@/lib/metadata";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};

  return buildMetadata({
    locale: "en",
    path: `/courses/${course.slug}`,
    title: course.title.en,
    description: course.tagline.en,
  });
}

export default async function EnglishCoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return <CourseDetailView course={course} locale="en" />;
}
