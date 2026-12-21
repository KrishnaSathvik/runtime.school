import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPARISONS, comparisonById } from "@/content/python-v2/tools/compare";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { pyCompareHref } from "@/content/python-v2/paths";
import { Comparator } from "@/features/python/Comparator";
import { compareLessonLinks } from "@/features/python/compare-lessons";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pyCompareMetadata } from "@/platform/python-seo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pyCompareMetadata((await params).id);
}

/** One comparison on its own page, so each is indexed by its own title and problem. */
export default async function Page({ params }: Props) {
  const { id } = await params;
  const c = comparisonById(id);
  if (!pythonRunnerEnabled() || !c) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Runtime", path: "/" }, { name: "Learn Python", path: "/python" }, { name: c.title, path: pyCompareHref(c.id) }])} />
      <Comparator id={id} lessons={compareLessonLinks()} />
    </>
  );
}
