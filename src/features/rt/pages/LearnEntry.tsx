import Link from "next/link";
import { courseOrder, getLesson, groups } from "@/content";
import { lessonSummaries } from "@/content/ux-summaries";
import { SqlContinue } from "@/features/rt/hubs/Continue";
import { sqlLessonHref } from "@/platform/sql-lesson-href";
import { Shell } from "../Shell";

/** Course order, split where the course moves to a new section (the same order Prev and Next follow). */
function sections() {
  const out: { label: string; items: { id: number; n: number; title: string }[] }[] = [];
  courseOrder.forEach((id, i) => {
    const lesson = getLesson(id);
    if (!lesson) return;
    const label = groups[lesson.group] ?? "";
    const last = out[out.length - 1];
    const item = { id, n: i + 1, title: lesson.title };
    if (last && last.label === label) last.items.push(item);
    else out.push({ label, items: [item] });
  });
  return out;
}

/**
 * /sql: every lesson in course order, rendered on the server, with a button to the learner's next lesson.
 * It used to open the next lesson straight away, which Google read as a redirect and never indexed.
 */
export function LearnEntry() {
  const first = courseOrder[0];
  return (
    <Shell path={[{ label: "sql" }, { label: "learn" }]} section="learn">
      <div className="rx-page rx-hub">
        <h1 className="rx-title">Learn SQL</h1>
        <p className="rx-lead">
          {courseOrder.length} short lessons, from your first SELECT to window functions, query plans and trusted reporting.
          Each one explains an idea, lets you run it on a real dataset in your browser, then gives you two challenges.
        </p>
        <p className="rx-hub-actions">
          <SqlContinue kind="learn" startHref={sqlLessonHref(first)} startLabel="Start with lesson 01" />
        </p>
        {sections().map(({ label, items }) => (
          <section key={`${items[0].n}-${label}`} aria-labelledby={`hub-${items[0].n}`}>
            <h2 id={`hub-${items[0].n}`} className="rx-hub-h">{label}</h2>
            <ol className="rx-hub-list">
              {items.map((r) => (
                <li key={r.id}>
                  <Link href={sqlLessonHref(r.id)}>
                    <span className="mono n">{String(r.n).padStart(2, "0")}</span>
                    <span className="t">
                      {r.title}
                      {lessonSummaries[r.id] && <span className="meta">{lessonSummaries[r.id]}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </Shell>
  );
}
