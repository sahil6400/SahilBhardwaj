# Sahil Bhardwaj — Portfolio (Next.js)

A rebuilt version of the portfolio at my-portfolio-drab-phi-96.vercel.app, using
Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Design concept

The site is styled as an engineering blueprint / schematic sheet — a deep navy
"drafting paper" background with a faint grid, cyan schematic lines, and
amber highlight accents. Section labels read like drawing annotations
("FIG—01, FIG—02…") and the hero features an animated architecture diagram
that draws itself in, echoing the kind of system diagrams a full-stack
developer actually produces for clients.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All resume content (profile, experience, projects, skills, stats) lives in
one place: `data/portfolio.ts`. Edit that file and every section updates
automatically — no need to touch component files for text changes.

## Adding your photo

Drop a photo into `public/images/` (e.g. `profile.jpg`) and reference it
wherever you'd like an avatar — a placeholder monogram badge is used in the
header/hero area by default so the site works immediately without one.

## Deploying

This is a standard Next.js app — deploy it the same way as the current site:

```bash
npm run build
```

Then push to GitHub and import the repo on [vercel.com](https://vercel.com),
or run `vercel` from the project root if you have the Vercel CLI installed.

## Structure

```
app/            Root layout, global styles, and the single page route
components/     Header, Hero, About, Experience, Projects, Skills, Contact, Footer
data/           portfolio.ts — all resume content in one typed file
```
