import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visibleQuestions } from "@/content/python-v2/content";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { pyQuestionHref } from "@/content/python-v2/paths";
import { QuestionScreen } from "@/features/python/Question";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pyQuestionMetadata } from "@/platform/python-seo";

type Props = { params: Promise<{ slug: string }> };

/** Built once at deploy time and served from the cache, rather than rendered on every visit. */
export function generateStaticParams() {
  return pythonRunnerEnabled() ? visibleQuestions().map((q) => ({ slug: q.slug })) : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pyQuestionMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const q = visibleQuestions().find((x) => x.slug === slug);
  if (!pythonRunnerEnabled() || !q) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Runtime", path: "/" }, { name: "Python practice", path: "/python/practice" }, { name: q.title, path: pyQuestionHref(q.slug) }])} />
      <QuestionScreen key={slug} slug={slug} />
    </>
  );
}
