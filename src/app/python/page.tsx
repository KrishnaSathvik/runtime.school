import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PythonLearnHub } from "@/features/python/Hubs";
import { pythonRunnerEnabled } from "@/platform/python-runner";
import { pyEntryMetadata } from "@/platform/python-seo";

export const metadata: Metadata = pyEntryMetadata("learn");

/** Learn: every lesson, with a button to the next unfinished one. Only exists where the Python runner is allowed (platform/python-runner.ts). */
export default function Page() {
  if (!pythonRunnerEnabled()) notFound();
  return <PythonLearnHub />;
}
