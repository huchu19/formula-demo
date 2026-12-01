import katex from "katex";
import Controls from "@/components/Controls";
import { sections } from "@/lib/formulas";

function renderTex(tex: string) {
  // Rendered once at build time: the browser receives finished HTML (plus MathML
  // for screen readers) and never has to typeset anything.
  return katex.renderToString(tex, {
    displayMode: true,
    output: "htmlAndMathml",
    throwOnError: true,
    strict: false,
  });
}

const strands = ["Pure", "Statistics", "Mechanics"] as const;

export default function Page() {
  const all = sections.flatMap((s) => s.formulas);
  const toLearn = all.filter((f) => !f.booklet).length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "A Level Maths Formula Sheet",
    learningResourceType: "Formula sheet",
    educationalLevel: "A Level",
    inLanguage: "en-GB",
    teaches: sections.map((s) => s.title),
    author: { "@type": "Person", name: "Hussain Naqvi", url: "https://huchu.is-a.dev" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bg-teal-800 text-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-100">
            Concept demo for MyMathsCloud · by Hussain Naqvi
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">A Level Maths Formula Sheet</h1>
          <p className="mt-3 max-w-2xl text-lg text-teal-50">
            Every formula for A Level Maths on one page, with the ones you have to memorise marked, because
            they&apos;re not in the exam booklet.
          </p>
          <ul className="mt-6 grid gap-2 text-sm text-teal-50 sm:grid-cols-2">
            <li>⚡ Real web page, not a PDF: maths is typeset at build time, so it loads instantly</li>
            <li>🔎 Search any formula, or show only what&apos;s not in the booklet</li>
            <li>🔗 Every formula has its own link, so a teacher can send a student straight to it</li>
            <li>🖨️ Prints cleanly, and the maths can be read aloud by screen readers</li>
          </ul>
        </div>
      </header>

      <Controls total={all.length} toLearn={toLearn} />

      <main className="mx-auto max-w-5xl px-4 pb-16">
        <nav aria-label="Topics" className="no-print mt-6 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-sm text-zinc-800 hover:border-teal-700 hover:text-teal-800"
            >
              {s.title}
            </a>
          ))}
        </nav>

        <p className="mt-4 text-sm text-zinc-600">
          <span className="mr-1 whitespace-nowrap rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-900">
            Memorise
          </span>
          not in the formulae booklet ·{" "}
          <span className="mx-1 whitespace-nowrap rounded bg-zinc-200 px-1.5 py-0.5 text-xs font-semibold text-zinc-800">
            In booklet
          </span>
          given in the exam. Tags follow the AQA A-level Mathematics (7357) formulae booklet.
        </p>

        {strands.map((strand) => (
          <div key={strand}>
            <h2 className="mt-12 border-b-2 border-teal-700 pb-1 text-2xl font-bold text-teal-900">{strand}</h2>
            {sections
              .filter((s) => s.strand === strand)
              .map((section) => (
                <section key={section.id} id={section.id} data-section aria-labelledby={`${section.id}-h`}>
                  <h3 id={`${section.id}-h`} className="mt-8 text-lg font-semibold text-zinc-900">
                    {section.title}
                  </h3>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {section.formulas.map((f) => (
                      <article
                        key={f.id}
                        id={f.id}
                        data-formula
                        data-booklet={String(f.booklet)}
                        data-search={`${f.name} ${section.title} ${strand} ${f.tip ?? ""}`.toLowerCase()}
                        className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-semibold text-zinc-900">
                            <a href={`#${f.id}`} className="hover:text-teal-800 hover:underline">
                              {f.name}
                            </a>
                          </h4>
                          {f.booklet ? (
                            <span className="shrink-0 rounded bg-zinc-200 px-1.5 py-0.5 text-xs font-semibold text-zinc-800">
                              In booklet
                            </span>
                          ) : (
                            <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-900">
                              Memorise
                            </span>
                          )}
                        </div>
                        <div dangerouslySetInnerHTML={{ __html: renderTex(f.tex) }} />
                        {f.tip && (
                          <p className="mt-2 border-l-4 border-teal-600 bg-teal-50 px-3 py-2 text-sm text-zinc-800">
                            <span className="font-semibold text-teal-900">Watch out: </span>
                            {f.tip}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              ))}
          </div>
        ))}
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-zinc-700">
          <p>
            Built by{" "}
            <a href="https://huchu.is-a.dev" className="font-medium text-teal-800 underline">
              Hussain Naqvi
            </a>{" "}
            as a concept for MyMathsCloud, using Next.js and KaTeX. Not affiliated with or endorsed by
            MyMathsCloud.
          </p>
        </div>
      </footer>
    </>
  );
}
