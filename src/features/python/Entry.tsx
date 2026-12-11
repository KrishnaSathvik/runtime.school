import { isLessonMastered, type Py2Progress } from "@/lib/python-progress-v2";

/** The course in order, reduced to what choosing the next step needs, so the hubs don't ship the whole course. */
export type PyLessonStep = { id: string; href: string; challenges: string[] };
export type PyQuestionStep = { id: string; href: string };

/** The learner's next lesson: the last one opened if it isn't mastered yet, otherwise the first that isn't. */
export function nextLessonHref(s: Py2Progress, lessons: PyLessonStep[]): string | undefined {
  const last = lessons.find((l) => l.id === s.last.learn);
  if (last && !isLessonMastered(s.lessons[last.id], last.challenges)) return last.href;
  const open = lessons.find((l) => !isLessonMastered(s.lessons[l.id], l.challenges));
  return (open ?? last ?? lessons[0])?.href;
}

/** The learner's next question: the last one opened if it isn't solved yet, otherwise the first unsolved one. */
export function nextQuestionHref(s: Py2Progress, questions: PyQuestionStep[]): string | undefined {
  const last = questions.find((q) => q.id === s.last.practice);
  if (last && !s.questions[last.id]?.solved) return last.href;
  const open = questions.find((q) => !s.questions[q.id]?.solved);
  return (open ?? last ?? questions[0])?.href;
}
