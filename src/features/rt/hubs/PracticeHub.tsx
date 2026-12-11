import { bankQuestions } from "@/content/question-bank";
import { SqlContinue } from "@/features/rt/hubs/Continue";
import { PracticeIndex } from "@/features/rt/PracticeIndex";
import { Shell } from "@/features/rt/Shell";

/**
 * /sql/practice: every practice question by level, rendered on the server, with a button to the learner's next one.
 * It used to open the next question straight away, which Google read as a redirect and never indexed.
 */
export function PracticeEntry() {
  return (
    <Shell path={[{ label: "sql", href: "/sql" }, { label: "practice" }]} section="practice">
      <div className="rx-page rx-hub">
        <h1 className="rx-title">SQL practice</h1>
        <p className="rx-lead">
          {bankQuestions.length} SQL questions on real business data, from easy filters to window functions and data quality checks.
          Write the query in your browser and it&apos;s checked against the expected result straight away.
        </p>
        <p className="rx-hub-actions">
          <SqlContinue kind="practice" startHref={`/sql/practice/${bankQuestions[0].slug}`} startLabel="Start with question 01" />
        </p>
        <PracticeIndex />
      </div>
    </Shell>
  );
}
