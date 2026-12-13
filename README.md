# Deepak Kumar Rana | QA Automation Portfolio

A static Astro portfolio featuring QA automation projects, an OrangeHRM case study, and a downloadable résumé. React runs in the optional résumé editor.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

The production build is written to `dist/`. On Vercel, use the Astro preset.

| Location | What to edit |
| --- | --- |
| `src/pages/index.astro` | Homepage introduction and core toolkit |
| `src/pages/work/orangehrm.astro` | OrangeHRM case study |
| `src/data/resume.json` | Contact links, projects, education, and résumé editor defaults |
| `src/data/projects.ts` | Featured project and project links |
| `src/styles/site.css` | Public layout and visual styles |
| `public/resume.pdf` | PDF linked from the public site |

## Draft a résumé

Run the development server with `PRIVATE_PREVIEW=1` and open `/resume-editor/`. Drafts are stored in the current browser. Export JSON for a portable backup or use the editor’s print action to save a PDF. To replace the public PDF, update `public/resume.pdf`.

The flag includes the editor route and provides no authentication. Leave it unset on public deployments.
