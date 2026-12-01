import type { Metadata } from "next";
import Link from "next/link";
import katex from "katex";

export const metadata: Metadata = {
  title: "404 – page not found (but you found this one, Francesca)",
};

const tex = String.raw`\lim_{x \to \text{this URL}} \text{page}(x) \;\; \text{does not exist}`;

export default function NotFound() {
  const html = katex.renderToString(tex, {
    displayMode: true,
    output: "htmlAndMathml",
    throwOnError: true,
    strict: false,
  });

  return (
    <>
      <header className="bg-teal-800 text-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-100">Error 404 · page not found</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Hi Francesca, I had a feeling you&apos;d check.</h1>
          <p className="mt-3 max-w-2xl text-lg text-teal-50">
            After I pointed out that MyMathsCloud doesn&apos;t have a 404 page, it would have been a bit
            awkward if mine didn&apos;t either. So here it is.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <article className="min-w-0 max-w-2xl rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-semibold text-zinc-900">Existence of the page you asked for</h2>
            <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-900">
              Memorise
            </span>
          </div>
          <div dangerouslySetInnerHTML={{ __html: html }} />
          <p className="mt-2 border-l-4 border-teal-600 bg-teal-50 px-3 py-2 text-sm text-zinc-800">
            <span className="font-semibold text-teal-900">Watch out: </span>
            Not in the booklet, and not on most websites either. Every site needs one, because sooner or later
            someone types the URL wrong (or goes looking on purpose).
          </p>
        </article>

        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Back to the formula sheet
        </Link>
      </main>
    </>
  );
}
