import { pyLessonHref, visibleLessons } from "@/content/python-v2/content";
import { COMPARISONS } from "@/content/python-v2/tools/compare";
import type { LessonLink } from "./Comparator";

/** Only the lessons a learner can open are linked; resolved on the server so the course never ships to the page. */
export function compareLessonLinks(): Record<string, LessonLink> {
  const wanted = new Set(COMPARISONS.flatMap((c) => c.lessons));
  return Object.fromEntries(visibleLessons().filter((l) => wanted.has(l.id)).map((l) => [l.id, { title: l.title, href: pyLessonHref(l.slug) }]));
}
