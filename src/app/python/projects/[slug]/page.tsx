import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visibleProjects } from "@/content/python-v2/content";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { pyProjectHref } from "@/content/python-v2/paths";
import { ProjectScreen } from "@/features/python/Project";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pyProjectMetadata } from "@/platform/python-seo";

type Props = { params: Promise<{ slug: string }> };

/** Built once at deploy time and served from the cache, rather than rendered on every visit. */
export function generateStaticParams() {
  return pythonRunnerEnabled() ? visibleProjects().map((p) => ({ slug: p.slug })) : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pyProjectMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = visibleProjects().find((x) => x.slug === slug);
  if (!pythonRunnerEnabled() || !p) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Runtime", path: "/" }, { name: "Python projects", path: "/python/projects" }, { name: p.title, path: pyProjectHref(p.slug) }])} />
      <ProjectScreen key={slug} slug={slug} />
    </>
  );
}
