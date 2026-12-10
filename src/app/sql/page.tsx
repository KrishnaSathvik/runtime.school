import type { Metadata } from "next";
import { LearnEntry } from "@/features/rt/pages/LearnEntry";
import { entryPages } from "@/platform/seo";

export const metadata: Metadata = entryPages.learn;

/** Learn: every lesson, with a button to the next unfinished one. */
export default function SqlHomePage() {
  return <LearnEntry />;
}
