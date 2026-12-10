"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { rtSectionHrefs } from "@/features/rt/entry";
import { useHydrated, useLearning } from "@/lib/learning-state";

/**
 * The hub's main button. The server (and a first visit) offers the first lesson or question; once saved progress
 * has loaded, the button goes wherever the learner's next step is, and says "Continue" when that isn't the start.
 */
export function ContinueButton({ resume, href, startHref, startLabel }: { resume: boolean; href: string; startHref: string; startLabel: string }) {
  return (
    <Link className="rx-btn primary" href={resume ? href : startHref}>
      {resume ? "Continue where you left off" : startLabel} <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}

export function SqlContinue({ kind, startHref, startLabel }: { kind: "learn" | "practice"; startHref: string; startLabel: string }) {
  const ready = useHydrated();
  // rtSectionHrefs already knows the last lesson or question opened, even one with only a draft and no check yet.
  const href = useLearning((s) => rtSectionHrefs(s)[kind]);
  return <ContinueButton resume={ready && href !== startHref} href={href} startHref={startHref} startLabel={startLabel} />;
}

