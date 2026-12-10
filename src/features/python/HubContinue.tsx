"use client";

import { ContinueButton } from "@/features/rt/hubs/Continue";
import { nextLessonHref, nextQuestionHref, type PyLessonStep, type PyQuestionStep } from "@/features/python/Entry";
import { usePy2, usePy2Ready } from "@/lib/python-progress-v2";

/** Python's hub button: the first lesson or question, or the learner's next one once saved progress has loaded. */
export function PythonContinue(props: { startHref: string; startLabel: string } & ({ kind: "learn"; steps: PyLessonStep[] } | { kind: "practice"; steps: PyQuestionStep[] })) {
  const { kind, startHref, startLabel } = props;
  const ready = usePy2Ready();
  const started = usePy2((s) => Object.keys(kind === "learn" ? s.lessons : s.questions).length > 0);
  const resume = ready && started;
  const s = usePy2.getState();
  const next = !resume ? undefined : props.kind === "learn" ? nextLessonHref(s, props.steps) : nextQuestionHref(s, props.steps);
  return <ContinueButton resume={resume && !!next} href={next ?? startHref} startHref={startHref} startLabel={startLabel} />;
}
