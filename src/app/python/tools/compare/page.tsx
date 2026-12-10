import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPARISONS } from "@/content/python-v2/tools/compare";
import { Comparator } from "@/features/python/Comparator";
import { compareLessonLinks } from "@/features/python/compare-lessons";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pyCompareMetadata } from "@/platform/python-seo";

// Opens the first comparison; that comparison's own page is the canonical one. Old ?c= links redirect (next.config.ts).
export const metadata: Metadata = pyCompareMetadata();

export default function Page() {
  if (!pythonRunnerEnabled()) notFound();
  return <Comparator id={COMPARISONS[0].id} lessons={compareLessonLinks()} />;
}
