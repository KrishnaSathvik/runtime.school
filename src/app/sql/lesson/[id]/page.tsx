import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { getLesson } from "@/content";
import { Lesson } from "@/features/rt/pages/Lesson";
import { courseJsonLd, lessonIds, lessonMetadata } from "@/platform/seo";
import { slugForLessonId } from "@/platform/sql-slugs";
import { resolveSqlLessonParam, sqlLessonHref } from "@/platform/sql-lesson-href";

type Props = { params: Promise<{ id: string }> };

/** Only the title addresses are built. A numbered address (/sql/lesson/3) moves permanently to its title address. */
export function generateStaticParams() {
  return lessonIds().map((id) => ({ id: slugForLessonId(id) ?? String(id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lessonId = resolveSqlLessonParam((await params).id);
  if (lessonId === undefined) return { title: "Lesson not found" };
  return lessonMetadata(lessonId) ?? { title: "Lesson not found" };
}

export default async function Page({ params }: Props) {
  const param = (await params).id;
  const lessonId = resolveSqlLessonParam(param);
  if (lessonId === undefined || !lessonMetadata(lessonId)) notFound();
  // next.config.ts redirects these already; this covers a lesson added since that list was built.
  if (sqlLessonHref(lessonId) !== `/sql/lesson/${param}`) permanentRedirect(sqlLessonHref(lessonId));
  return (
    <>
      <JsonLd data={courseJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Runtime", path: "/" }, { name: "Learn SQL", path: "/sql" }, { name: getLesson(lessonId)!.title, path: sqlLessonHref(lessonId) }])} />
      <Lesson lessonId={lessonId} />
    </>
  );
}
