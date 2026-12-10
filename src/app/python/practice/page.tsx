import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PythonPracticeHub } from "@/features/python/Hubs";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pyEntryMetadata } from "@/platform/python-seo";

export const metadata: Metadata = pyEntryMetadata("practice");

/** Practice: every question, with a button to the next unsolved one. */
export default function Page() {
  if (!pythonRunnerEnabled()) notFound();
  return <PythonPracticeHub />;
}
