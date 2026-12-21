import type { Metadata } from "next";
import { Landing } from "@/features/rt/pages/Landing";
import { BRAND_NAME, BRAND_SEARCH_DESCRIPTION, BRAND_SEARCH_TITLE } from "@/platform/brand";
import { siteJsonLd } from "@/platform/seo";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pysparkEnabled } from "@/platform/pyspark-flag";
import "./sql/rt.css";

export const metadata: Metadata = {
  title: {
    absolute: `${BRAND_NAME} — ${BRAND_SEARCH_TITLE}`,
  },
  description: BRAND_SEARCH_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${BRAND_NAME} — ${BRAND_SEARCH_TITLE}`,
    description: BRAND_SEARCH_DESCRIPTION,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${BRAND_NAME} — Learn by doing.` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — ${BRAND_SEARCH_TITLE}`,
    description: BRAND_SEARCH_DESCRIPTION,
    images: ["/og.png"],
  },
};

/** Subject picker; SQL learning starts at /sql. */
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }} />
      <Landing pythonAvailable={pythonRunnerEnabled()} pysparkAvailable={pysparkEnabled()} />
    </>
  );
}
