"use client";

import { ContinueButton } from "@/features/rt/hubs/Continue";
import { nextLessonHref, nextQuestionHref, type PyLessonStep, type PyQuestionStep } from "@/features/python/Entry";
import { usePy2, usePy2Ready } from "@/lib/python-progress-v2";

/** Python's hub button: the first lesson or question, or the learner's next one once saved progress has loaded. */
export function PythonContinue(props: { startHref: string; startLabel: string } & ({ kind: "learn"; steps: PyLessonStep[] } | { kind: "practice"; steps: PyQuestionStep[] })) {
  const { kind, startHref, startLabel } = props;
  const ready = usePy2Ready();
  // Re-render when progress changes; the next step itself comes from the last lesson or question opened.
  usePy2((s) => (kind === "learn" ? s.lessons : s.questions));
  usePy2((s) => s.last);
  const s = usePy2.getState();
  const next = !ready ? undefined : props.kind === "learn" ? nextLessonHref(s, props.steps) : nextQuestionHref(s, props.steps);
  return <ContinueButton resume={!!next && next !== startHref} href={next ?? startHref} startHref={startHref} startLabel={startLabel} />;
}
