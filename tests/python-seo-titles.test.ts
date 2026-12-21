import { describe, expect, it } from "vitest";
import { pyLessonMetadata, pyProjectMetadata, pyQuestionMetadata, withPython } from "@/platform/python-seo";
import { lessonMetadata, syntaxConceptMetadata, withSql } from "@/platform/seo";
import { courseOrder } from "@/content";
import { SYNTAX_CONCEPTS } from "@/content/syntax-notes";
import { visibleLessons } from "@/content/python-v2/content";

describe("search titles", () => {
  it("names the language once", () => {
    expect(withPython("Build a list")).toBe("Build a list in Python");
    expect(withPython("Python execution")).toBe("Python execution");
    expect(withSql("Filter with WHERE")).toBe("Filter with WHERE in SQL");
    expect(withSql("SQL foundations")).toBe("SQL foundations");
  });

  it("puts Python or SQL in every lesson title", () => {
    for (const l of visibleLessons()) expect(String(pyLessonMetadata(l.slug).title)).toMatch(/python/i);
    for (const id of courseOrder) expect(String(lessonMetadata(id)!.title)).toMatch(/\bsql\b/i);
  });

  it("uses the hand-written titles and descriptions", () => {
    expect(pyLessonMetadata("dict-comprehension").title).toBe("Python dictionary comprehension: build a dict in one line");
    expect(pyQuestionMetadata("fix-the-price-ranking").title).toBe("Fix a Python sort that ranks prices as text — Python practice");
    for (const slug of ["travel-booking", "complaint-cases"]) expect(String(pyProjectMetadata(slug).description)).not.toMatch(/^Simulated/);
  });

  it("keeps underscores inside names in descriptions", () => {
    expect(String(pyQuestionMetadata("fix-the-price-ranking").description)).toContain("most_expensive");
  });

  it("gives every Compare Syntax concept its own canonical page", () => {
    for (const c of SYNTAX_CONCEPTS) expect(syntaxConceptMetadata(c.id)!.alternates!.canonical).toBe(`/sql/syntax/${c.id}`);
    expect(syntaxConceptMetadata()!.alternates!.canonical).toBe(`/sql/syntax/${SYNTAX_CONCEPTS[0].id}`);
  });
});
