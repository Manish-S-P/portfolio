# Manish S P · Portfolio

Personal portfolio built with **Next.js (App Router) + TypeScript**, animated with **GSAP**. Every page is statically generated, so the site is plain HTML at runtime.

Live: https://manishsp.vercel.app

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

- `lib/content.ts`: all copy and data: projects, case studies, timeline, stack, interests, links. Most edits happen here.
- `app/page.tsx`: the home page, sections in order.
- `app/work/[slug]/page.tsx`: one case study page per entry in `CASES`, generated at build time (`/work/stashit`, `/work/coastly`, `/work/nightcrew`).
- `components/`: one file per section (`Hero`, `About`, `Work`, `Stack`, `Interests`, `Contact`) plus small pieces (`Deck`, `ProjectVisual`, `SequenceDiagram`, `Cursor`).
- `app/globals.css`: design tokens and all styles.
- `app/fonts/`: Archivo variable font (weight and width axes), self-hosted.
- `public/`: the StashIT product video and the interest pictures.

## Adding a project

1. Add a card to `PROJECTS` and a case study to `CASES` in `lib/content.ts`, using the same `id`.
2. Add its links to `LINKS` (an empty string hides that button).
3. Add a small illustration for its card in `components/ProjectVisual.tsx`.

A case study with `wip` set shows only the problem and a work-in-progress note.

## Notes

- The intro curtain plays once per browser session; reduced motion turns it and the other animations off.
- The case study diagram (`SequenceDiagram`) puts each lane on two half-columns, so arrows start and end on a lane's centre line.
