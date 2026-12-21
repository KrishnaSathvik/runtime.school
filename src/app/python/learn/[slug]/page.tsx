import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visibleLessons } from "@/content/python-v2/content";
import { pyCompareHref, pyLessonHref } from "@/content/python-v2/paths";
import { COMPARISONS } from "@/content/python-v2/tools/compare";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { LessonScreen } from "@/features/python/Lesson";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pyCourseJsonLd, pyLessonMetadata } from "@/platform/python-seo";

type Props = { params: Promise<{ slug: string }> };

/** Built once at deploy time and served from the cache, rather than rendered on every visit. */
export function generateStaticParams() {
  return pythonRunnerEnabled() ? visibleLessons().map((l) => ({ slug: l.slug })) : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pyLessonMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const lesson = visibleLessons().find((l) => l.slug === slug);
  if (!pythonRunnerEnabled() || !lesson) notFound();
  // Comparisons that list this lesson, resolved here so the comparison data never ships to the lesson page.
  const compare = COMPARISONS.filter((c) => c.lessons.includes(lesson.id)).map((c) => ({ title: c.title, href: pyCompareHref(c.id) }));
  return (
    <>
      <JsonLd data={pyCourseJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Runtime", path: "/" }, { name: "Learn Python", path: "/python" }, { name: lesson.title, path: pyLessonHref(lesson.slug) }])} />
      <LessonScreen key={slug} slug={slug} compare={compare} />
    </>
  );
}
