# A Level Maths Formula Sheet – concept demo

A concept demo built for MyMathsCloud by Hussain Naqvi: the A Level Maths formula sheet as a fast, searchable web page instead of a PDF.

- Next.js (static export) + Tailwind + KaTeX, maths typeset at build time (HTML + MathML for screen readers)
- Search, "only what I need to memorise" filter (tags follow the AQA 7357 formulae booklet), a link for every formula, print-to-PDF
- `noindex` so the demo doesn't compete with the real site in Google

## Run locally

    npm install
    npm run dev

## Deploy

Push to GitHub and import the repo at vercel.com/new (no settings needed), or run `npx vercel --prod` in this folder.
