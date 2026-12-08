# Deepak Kumar Rana | QA Automation Portfolio

A résumé-first, multipage portfolio built with **Astro, TypeScript, and React**. Astro renders the public pages to static HTML. React hydrates only the private editing workspace. The public pages do not need JavaScript to show the résumé, work, or contact information.

## Run locally

Use Node.js 24 and npm:

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

`dist/` is the production output. On Vercel use the Astro preset with `npm run build` and the default `dist` output. No backend, accounts, or environment variables are required for the public build.

| Location | What it controls |
| --- | --- |
| `src/data/resume.json` | Published résumé: profile, skills, experience, projects, and education |
| `src/pages/` | Résumé at `/`, Work at `/work/`, About/contact at `/about/` |
| `src/styles/site.css` | Pastel palette, responsive layouts, motion, and PDF print styles |
| `public/resume.pdf` | Preserved original PDF at the existing URL; the web résumé prints from live data |

## Update your résumé

Use your private résumé editor to tailor a draft and print or save it as PDF. Drafts are saved in the current browser, not synced across devices. Download/import JSON for a portable backup. To publish selected changes, copy the JSON into `src/data/resume.json` in GitHub while signed in with repository write access, or replace it locally and commit. Push/merge to your production deployment branch only when ready.

To build the editor for local use, set `PRIVATE_PREVIEW=1` before running `npm run dev` and open `/resume-editor/`. The environment flag only includes the route; it is not authentication. Never enable it on a public deployment. The hosted editor is on a separate owner-private preview, not the public site.
