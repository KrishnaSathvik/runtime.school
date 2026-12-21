import type { Metadata } from "next";
import { PY_DBLAB_HREF, PY_PERF_HREF, PY_PLAYGROUND_HREF, pyCompareHref, pyDatasetHref, pyLessonHref, pyProjectHref, pyQuestionHref, visibleLessons, visibleProjects, visibleQuestions } from "@/content/python-v2/content";
import { toolDataset, toolDatasets } from "@/content/python-v2/tools/friendly";
import { COMPARISONS, comparisonById } from "@/content/python-v2/tools/compare";
import { BRAND_NAME, SITE_URL } from "@/platform/brand";

/** Search-engine metadata for the public Python pages (/python/…). One canonical URL per page, like SQL's seo.ts. */

/** Markdown to one plain line: no code ticks, emphasis, links or line breaks. */
const plain = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    // _emphasis_ loses its underscores; a name such as most_expensive keeps them.
    .replace(/(^|[^\w])_([^_]+)_(?!\w)/g, "$1$2")
    .replace(/[`*#>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const clip = (s: string, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…`);

type ShareCard = { url: string; width: number; height: number; alt: string };

const card = (file: string, alt: string): ShareCard => ({ url: `/${file}`, width: 1280, height: 720, alt });

/** One share card per Python section (public/og-python-*.png); `python` is the general one. */
const SHARE = {
  python: card("og-python.png", "Runtime Python. Learn Python by doing: write programs, run them, understand the results."),
  learn: card("og-python-learn.png", "Learn Python. Read it. Run it. Lessons, two challenges, a concept check."),
  practice: card("og-python-practice.png", "Python Practice. Write the code. Check it. Real programs, graded the moment you run them."),
  projects: card("og-python-projects.png", "Python Projects. A brief, then the work: milestones, checked as you go."),
  playground: card("og-python-playground.png", "Python Playground. Explore; nothing is graded. Files, data and libraries in the browser."),
  datasets: card("og-python-datasets.png", "Python Datasets. Files, columns, and tricky rows."),
  lab: card("og-python-lab.png", "Database Lab. Query it from Python. Change rows, then reset the file."),
  performance: card("og-python-performance.png", "Performance Lab. See which way is faster: time a list against a set."),
  compare: card("og-python-compare.png", "Compare Approaches. One problem, several ways: same input, different Python."),
};

/** Share title, description and card. A page's own openGraph replaces the root one, so the card is named every time. */
const share = (title: string, description: string, path: string, image: ShareCard): Pick<Metadata, "openGraph" | "twitter"> => ({
  openGraph: { title: `${title} · ${BRAND_NAME}`, description, url: path, siteName: BRAND_NAME, type: "website", images: [image] },
  twitter: { card: "summary_large_image", title: `${title} · ${BRAND_NAME}`, description, images: [image.url] },
});

function page(title: string, description: string, path: string, image: ShareCard = SHARE.python): Metadata {
  const d = clip(plain(description));
  return { title, description: d, alternates: { canonical: path }, ...share(title, d, path, image) };
}

/** A missing lesson, question, project or dataset: never indexed. */
export const pyMissing = (title: string): Metadata => ({ title, robots: { index: false, follow: false } });

/** Puts the language in a title that doesn't name it, because that's what people add to a search ("… in Python"). */
export const withPython = (title: string) => (/\bpython\b/i.test(title) ? title : `${title} in Python`);

/**
 * Search titles for the pages Google shows most (Search Console, Dec 2026), worded the way people search for them.
 * Every other lesson uses its own title with "in Python" added.
 */
const LESSON_TITLES: Record<string, string> = {
  "dict-comprehension": "Python dictionary comprehension: build a dict in one line",
  "figures-and-axes": "Matplotlib figure and axes in Python (plt.subplots, ax.plot)",
  "commit-or-roll-back": "Python sqlite3 transactions: commit and rollback",
};
const QUESTION_TITLES: Record<string, string> = {
  "fix-the-price-ranking": "Fix a Python sort that ranks prices as text",
};
const PROJECT_TITLES: Record<string, string> = {
  "travel-booking": "Travel booking simulator with SQLite",
};
/** Search snippets for projects whose story opens with a note about what is simulated rather than what you build. */
const PROJECT_DESCRIPTIONS: Record<string, string> = {
  "travel-booking":
    "Build a travel booking simulator in Python: describe a listing, check whether a room is free, refuse stays that include a closed day, and save bookings to SQLite.",
  "complaint-cases":
    "Build a complaint case tracker in Python: move each case from new to assigned to closed, refuse invalid changes, and write an audit line for every close.",
};

export function pyLessonMetadata(slug: string): Metadata {
  const l = visibleLessons().find((x) => x.slug === slug);
  if (!l) return pyMissing("Lesson not found");
  return page(LESSON_TITLES[l.slug] ?? withPython(l.title), `${l.lede} Write and run real Python in your browser, then solve two challenges.`, pyLessonHref(l.slug), SHARE.learn);
}

export function pyQuestionMetadata(slug: string): Metadata {
  const q = visibleQuestions().find((x) => x.slug === slug);
  if (!q) return pyMissing("Question not found");
  return page(`${QUESTION_TITLES[q.slug] ?? q.title} — Python practice`, `${plain(q.prompt)} ${q.difficulty[0].toUpperCase()}${q.difficulty.slice(1)} Python question. Write the code, run it in your browser and check it.`, pyQuestionHref(q.slug), SHARE.practice);
}

export function pyProjectMetadata(slug: string): Metadata {
  const p = visibleProjects().find((x) => x.slug === slug);
  if (!p) return pyMissing("Project not found");
  return page(`${PROJECT_TITLES[p.slug] ?? p.title} — Python project`, PROJECT_DESCRIPTIONS[p.slug] ?? p.story, pyProjectHref(p.slug), SHARE.projects);
}

/** One page per dataset; the plain Datasets page shows the first, so that's its canonical address. */
export function pyDatasetMetadata(id?: string): Metadata {
  const d = id ? toolDataset(id) : toolDatasets[0];
  if (!d) return pyMissing("Dataset not found");
  const path = !id || d.id === toolDatasets[0].id ? "/python/tools/datasets" : pyDatasetHref(d.id);
  return page(`${d.name} dataset — Python Datasets`, `${d.blurb} See its files, columns and tricky rows, then load it in the Python Playground.`, path, SHARE.datasets);
}

export const pyToolMetadata = {
  playground: page("Python Playground", "Write and run Python in your browser: several files, real datasets under data/, and pandas, NumPy, Matplotlib and more loaded from your imports. Nothing is graded.", PY_PLAYGROUND_HREF, SHARE.playground),
  databaseLab: page("Python Database Lab", "Query and change a real SQLite database from Python with sqlite3: transactions, indexes and query plans, on a copy you can reset.", PY_DBLAB_HREF, SHARE.lab),
  performanceLab: page("Python Performance Lab", "Time two ways of writing the same Python on the same input, check they agree, and see which is faster and why.", PY_PERF_HREF, SHARE.performance),
  projects: page("Python Projects", "Build real Python programs one milestone at a time: shopping carts, data pipelines, API clients and more, checked as you go.", "/python/projects", SHARE.projects),
};

/**
 * One comparison per page (/python/tools/compare/<id>). The plain Compare page opens the first comparison, so its
 * canonical is that comparison's own page.
 */
export function pyCompareMetadata(id?: string): Metadata {
  const c = id ? comparisonById(id) : COMPARISONS[0];
  if (!c) return pyMissing("Comparison not found");
  const ways = c.approaches.length === 2 ? "two ways" : `${c.approaches.length} ways`;
  return page(`${c.title} — Compare Python approaches`, `${plain(c.problem)} The same Python problem solved ${ways}, run on the same input, with what really differs and when to use each.`, pyCompareHref(c.id), SHARE.compare);
}

/** The Learn and Practice hubs list the whole course, so each one is its own canonical page. */
export function pyEntryMetadata(kind: "learn" | "practice"): Metadata {
  return kind === "learn"
    ? page(
        "Learn Python",
        `Learn Python in ${visibleLessons().length} lessons that run real code in your browser: variables, loops, functions, files, pandas and NumPy, with challenges as you go.`,
        "/python",
        SHARE.python,
      )
    : page(
        "Python practice questions",
        `${visibleQuestions().length} Python practice questions, easy to hard. Write the code, run it in your browser and check it instantly.`,
        "/python/practice",
        SHARE.practice,
      );
}

/** schema.org data for the Python course, embedded on lesson pages. */
export function pyCourseJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Python",
    description: "Learn Python by writing real programs: lessons, practice questions and projects that run in your browser.",
    url: `${SITE_URL}/python`,
    provider: { "@type": "Organization", name: BRAND_NAME, url: SITE_URL },
    isAccessibleForFree: true,
    inLanguage: "en",
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", category: "Free" },
  };
}

/** Every indexable Python page, for the sitemap. */
export function pySitemapPaths(): { path: string; priority: number }[] {
  return [
    { path: "/python", priority: 0.9 },
    { path: "/python/practice", priority: 0.8 },
    ...visibleLessons().map((l, i) => ({ path: pyLessonHref(l.slug), priority: i === 0 ? 0.9 : 0.7 })),
    ...visibleQuestions().map((q) => ({ path: pyQuestionHref(q.slug), priority: 0.6 })),
    { path: "/python/projects", priority: 0.8 },
    ...visibleProjects().map((p) => ({ path: pyProjectHref(p.slug), priority: 0.6 })),
    { path: PY_PLAYGROUND_HREF, priority: 0.5 },
    { path: "/python/tools/datasets", priority: 0.5 },
    ...toolDatasets.slice(1).map((d) => ({ path: pyDatasetHref(d.id), priority: 0.4 })),
    { path: PY_DBLAB_HREF, priority: 0.5 },
    { path: PY_PERF_HREF, priority: 0.5 },
    ...COMPARISONS.map((c) => ({ path: pyCompareHref(c.id), priority: 0.4 })),
  ];
}
