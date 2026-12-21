import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { SYNTAX_CONCEPTS } from "@/content/syntax-notes";
import { Syntax } from "@/features/rt/pages/Syntax";
import { syntaxConceptMetadata, syntaxHref } from "@/platform/seo";

type Props = { params: Promise<{ concept: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SYNTAX_CONCEPTS.map((c) => ({ concept: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return syntaxConceptMetadata((await params).concept) ?? { title: "Concept not found" };
}

/** One concept on its own page, so each is indexed by its own title and examples. */
export default async function Page({ params }: Props) {
  const { concept } = await params;
  const c = SYNTAX_CONCEPTS.find((x) => x.id === concept);
  if (!c) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Runtime", path: "/" }, { name: "Learn SQL", path: "/sql" }, { name: c.title, path: syntaxHref(c.id) }])} />
      <Syntax id={c.id} />
    </>
  );
}
