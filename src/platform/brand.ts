/** Runtime — public brand. Domain: runtime.school, served from www.runtime.school. */
export const BRAND_NAME = "Runtime";
export const BRAND_DOMAIN = "runtime.school";
export const BRAND_TAGLINE = "Learn it. Run it. Understand it.";
export const BRAND_DESCRIPTION =
  "Learn technical skills by actually using them: structured lessons, real code running in your browser, and practical projects, in SQL and Python.";
/** The homepage's title and description in search results: what the site teaches, in the words people search. */
export const BRAND_SEARCH_TITLE = "Learn SQL and Python by running real code";
export const BRAND_SEARCH_DESCRIPTION =
  "Free interactive SQL and Python courses that run in your browser: short lessons, practice questions checked instantly, and real projects on real datasets.";
/** Canonical site origin (the www host); override with NEXT_PUBLIC_SITE_URL for previews. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://www.${BRAND_DOMAIN}`;
