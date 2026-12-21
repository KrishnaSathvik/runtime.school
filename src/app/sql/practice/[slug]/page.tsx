import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { bankBySlug } from "@/content/question-bank";
import { PracticeTask } from "@/features/rt/pages/Practice";
import { practiceRouteSlugs, questionMetadata } from "@/platform/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return practiceRouteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return questionMetadata((await params).slug) ?? { title: "Question not found" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const q = bankBySlug.get(slug);
  if (!q || !questionMetadata(slug)) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Runtime", path: "/" }, { name: "SQL practice", path: "/sql/practice" }, { name: q.title, path: `/sql/practice/${q.slug}` }])} />
      <PracticeTask slug={slug} />
    </>
  );
}
