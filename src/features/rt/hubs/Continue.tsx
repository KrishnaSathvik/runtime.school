"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { rtSectionHrefs } from "@/features/rt/entry";
import { useHydrated, useLearning } from "@/lib/learning-state";

/**
 * The hub's main button. The server (and a first visit) offers the first lesson or question; once saved progress
 * has loaded, someone who has started gets their next unfinished one instead.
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
  const href = useLearning((s) => rtSectionHrefs(s)[kind]);
  const started = useLearning((s) => Object.keys(kind === "learn" ? s.stats : s.questions).length > 0);
  return <ContinueButton resume={ready && started} href={href} startHref={startHref} startLabel={startLabel} />;
}

