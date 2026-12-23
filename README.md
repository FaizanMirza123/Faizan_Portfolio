# Faizan Saleh, portfolio

Source of [faizan-portfolio-dv8r.vercel.app](https://faizan-portfolio-dv8r.vercel.app).

- **Home page:** one page with a WebGL point cloud (three.js) behind it. The same points re-form for each section: a speaking sphere, seven research-topic clusters, a voice waveform, a torus knot, and a sheet of paper for the CV section.
- **CV generator:** `/cv/research`, `/cv/ai`, `/cv/backend` and `/cv/fullstack` render a role-specific A4 CV from the same data as the site. The matching PDFs are in `public/cv/`, and `public/resume.pdf` is a copy of the full-stack one.

## Editing content

- `src/data/profile.ts` holds every fact used by the site and the CVs: jobs, projects, skills, education and research interests.
- `src/data/cv.ts` decides what each CV shows: section order, which jobs and projects, and the summary. Each bullet in `profile.ts` lists the roles it appears in.
- Project links are shown only for demos that are online. Add a `link` to a project in `profile.ts` when it is back up.

After changing either file, rebuild the PDFs:

```sh
npm run cv:pdf
```

This builds the site, serves it locally and prints each CV with headless Edge or Chrome. Set `CHROME_PATH` if the browser is not found.

## Commands

```sh
npm install
npm run dev      # local site at http://localhost:8080
npm run build    # production build in dist/
npm run cv:pdf   # regenerate public/cv/*.pdf and public/resume.pdf
```

## Notes

- The scene lives in `src/components/scene/` and loads after the page text. Visitors who prefer reduced motion get a still version, and without WebGL the page keeps its CSS glow.
- `vercel.json` sends every route to `index.html`, so `/cv/...` links work when opened directly.
