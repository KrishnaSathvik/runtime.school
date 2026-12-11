import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { courseOrder } from "@/content";
import { COMPARISONS } from "@/content/python-v2/tools/compare";
import { pyCompareHref } from "@/content/python-v2/paths";
import { entryPages } from "@/platform/seo";
import { pyCompareMetadata, pyEntryMetadata, pySitemapPaths } from "@/platform/python-seo";
import { retiredRedirects } from "@/platform/retired-urls";
import { sqlLessonHref } from "@/platform/sql-lesson-href";

/** What Search Console flagged: hubs that redirected, duplicate lesson addresses, ?c= variants and build-time dates. */
describe("search indexing", () => {
  it("lists the Learn and Practice hubs as their own canonical pages", () => {
    expect(entryPages.learn.alternates?.canonical).toBe("/sql");
    expect(entryPages.practice.alternates?.canonical).toBe("/sql/practice");
    expect(pyEntryMetadata("learn").alternates?.canonical).toBe("/python");
    expect(pyEntryMetadata("practice").alternates?.canonical).toBe("/python/practice");
    const paths = new Set(sitemap().map((e) => new URL(e.url).pathname));
    expect(paths).toContain("/sql");
    expect(paths).toContain("/sql/practice");
    const py = new Set(pySitemapPaths().map((p) => p.path));
    expect(py).toContain("/python");
    expect(py).toContain("/python/practice");
  });

  it("gives no sitemap entry a made-up modification date", () => {
    expect(sitemap().filter((e) => e.lastModified !== undefined)).toEqual([]);
  });

  it("moves every numbered lesson address to its title address", () => {
    const redirects = new Map(retiredRedirects().map((r) => [r.source, r.destination]));
    for (const id of courseOrder) {
      const href = sqlLessonHref(id);
      if (href === `/sql/lesson/${id}`) continue;
      expect(redirects.get(`/sql/lesson/${id}`), String(id)).toBe(href);
      expect(redirects.get(`/lesson/${id}`), String(id)).toBe(href);
    }
  });

  it("gives every Python comparison its own canonical page", () => {
    const py = new Set(pySitemapPaths().map((p) => p.path));
    for (const c of COMPARISONS) {
      expect(pyCompareMetadata(c.id).alternates?.canonical).toBe(pyCompareHref(c.id));
      expect(py).toContain(pyCompareHref(c.id));
    }
    expect(pyCompareMetadata().alternates?.canonical).toBe(pyCompareHref(COMPARISONS[0].id));
  });
});
