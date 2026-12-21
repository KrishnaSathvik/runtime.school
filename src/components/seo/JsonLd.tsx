import { SITE_URL } from "@/platform/brand";

/** One step of a breadcrumb trail: the page's name and its path on this site. */
export type Crumb = { name: string; path: string };

/** schema.org BreadcrumbList, so Google can show the page's place in the course instead of its raw address. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
  };
}

/** Structured data for search engines. "<" is escaped so content text can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
