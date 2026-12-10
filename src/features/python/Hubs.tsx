import Link from "next/link";
import { pyLessonHref, pyQuestionHref, visibleLessons, visibleQuestions } from "@/content/python-v2/content";
import { pyRegistry } from "@/content/python-v2/registry";
import { Shell } from "@/features/rt/Shell";
import { PythonContinue } from "./HubContinue";

type Row = { id: string; n: number; href: string; title: string; meta?: string };

const moduleTitle = (id: string) => pyRegistry.modules.find((m) => m.id === id)?.title ?? id;
const LEVEL: Record<string, string> = { easy: "Easy", medium: "Medium", hard: "Hard" };

/** Rows in course order, split where the course moves to a new module. Each keeps its number, as on its own page. */
function byModule(rows: (Row & { module: string })[]) {
  const out: { label: string; items: Row[] }[] = [];
  for (const r of rows) {
    const label = moduleTitle(r.module);
    const last = out[out.length - 1];
    if (last && last.label === label) last.items.push(r);
    else out.push({ label, items: [r] });
  }
  return out;
}

function HubList({ sections }: { sections: { label: string; items: Row[] }[] }) {
  return sections.map(({ label, items }) => (
    <section key={`${items[0].n}-${label}`} aria-labelledby={`hub-${items[0].n}`}>
      <h2 id={`hub-${items[0].n}`} className="rx-hub-h">{label}</h2>
      <ol className="rx-hub-list">
        {items.map((r) => (
          <li key={r.id}>
            <Link href={r.href}>
              <span className="mono n">{String(r.n).padStart(2, "0")}</span>
              <span className="t">
                {r.title}
                {r.meta && <span className="meta">{r.meta}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  ));
}

/**
 * /python: every lesson by module, rendered on the server, with a button to the learner's next lesson.
 * It used to open the next lesson straight away, which Google read as a redirect and never indexed.
 */
export function PythonLearnHub() {
  const lessons = visibleLessons();
  const rows = lessons.map((l, i) => ({ id: l.id, n: i + 1, href: pyLessonHref(l.slug), title: l.title, meta: l.lede, module: l.entry.module }));
  return (
    <Shell subject="python" section="learn" path={[{ label: "python" }, { label: "learn" }]}>
      <div className="rx-page rx-hub">
        <h1 className="rx-title">Learn Python</h1>
        <p className="rx-lead">
          {lessons.length} lessons that run real Python in your browser, from variables and loops to files, pandas and NumPy.
          Each one explains an idea, lets you run it, then gives you two challenges and a concept check.
        </p>
        {lessons[0] && (
          <p className="rx-hub-actions">
            <PythonContinue
              kind="learn"
              steps={lessons.map((l) => ({ id: l.id, href: pyLessonHref(l.slug), challenges: l.challenges.map((c) => c.id) }))}
              startHref={pyLessonHref(lessons[0].slug)}
              startLabel="Start with lesson 01"
            />
          </p>
        )}
        <HubList sections={byModule(rows)} />
      </div>
    </Shell>
  );
}

/**
 * /python/practice: every practice question by module, rendered on the server, with a button to the learner's next one.
 * It used to open the next question straight away, which Google read as a redirect and never indexed.
 */
export function PythonPracticeHub() {
  const questions = visibleQuestions();
  const rows = questions.map((q, i) => ({ id: q.id, n: i + 1, href: pyQuestionHref(q.slug), title: q.title, meta: LEVEL[q.difficulty] ?? q.difficulty, module: q.entry.module }));
  return (
    <Shell subject="python" section="practice" path={[{ label: "python", href: "/python" }, { label: "practice" }]}>
      <div className="rx-page rx-hub">
        <h1 className="rx-title">Python practice</h1>
        <p className="rx-lead">
          {questions.length} Python questions, easy to hard, grouped by topic. Write the code in your browser and it&apos;s
          checked the moment you run it.
        </p>
        {questions[0] && (
          <p className="rx-hub-actions">
            <PythonContinue
              kind="practice"
              steps={questions.map((q) => ({ id: q.id, href: pyQuestionHref(q.slug) }))}
              startHref={pyQuestionHref(questions[0].slug)}
              startLabel="Start with question 01"
            />
          </p>
        )}
        <HubList sections={byModule(rows)} />
      </div>
    </Shell>
  );
}
