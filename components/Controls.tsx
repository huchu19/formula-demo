"use client";

import { useEffect, useState } from "react";

export default function Controls({ total, toLearn }: { total: number; toLearn: number }) {
  const [query, setQuery] = useState("");
  const [learnOnly, setLearnOnly] = useState(false);
  const [shown, setShown] = useState(total);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll<HTMLElement>("[data-section]").forEach((section) => {
      let visibleInSection = 0;
      section.querySelectorAll<HTMLElement>("[data-formula]").forEach((card) => {
        const matchesText = !q || (card.dataset.search ?? "").includes(q);
        const matchesLearn = !learnOnly || card.dataset.booklet === "false";
        const visible = matchesText && matchesLearn;
        card.hidden = !visible;
        if (visible) visibleInSection++;
      });
      section.hidden = visibleInSection === 0;
      count += visibleInSection;
    });
    setShown(count);
  }, [query, learnOnly]);

  return (
    <div className="no-print sticky top-0 z-10 border-b border-zinc-200 bg-stone-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
        <label className="relative min-w-0 flex-1 basis-64">
          <span className="sr-only">Search formulas</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. chain rule, binomial, suvat"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/30"
          />
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-zinc-800">
          <input
            type="checkbox"
            checked={learnOnly}
            onChange={(e) => setLearnOnly(e.target.checked)}
            className="h-4 w-4 accent-teal-700"
          />
          Only what I need to memorise ({toLearn})
        </label>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Print / save as PDF
        </button>
        <p className="w-full text-xs text-zinc-600" aria-live="polite">
          Showing {shown} of {total} formulas
        </p>
      </div>
    </div>
  );
}
