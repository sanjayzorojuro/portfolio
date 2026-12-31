# Sanjay Rao’s portfolio

A React and TypeScript portfolio with a homepage, an interactive skills section on About, an Achievements page, and six project pages. Each project opens an animated cutaway that explains the interface or outcome, the implementation, and the data or code structure.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check the project and build the nine pages into `dist/`. Run `npm run preview` to inspect that build in a browser.

## Publish to GitHub Pages

1. Create a public GitHub repository named `portfolio` with `main` as the default branch.
2. Extract this archive. Commit its contents at the root of the repository, including the hidden `.github/workflows/deploy.yml` file.
3. In the repository, choose **Settings → Pages → Source → GitHub Actions**.
4. In **Actions**, run **Deploy portfolio to GitHub Pages** on `main`. Later pushes to `main` run it automatically.
5. After the workflow succeeds, open the deployed URL shown in its **Publish site** job. For a repository named `portfolio` under `sanjayzorojuro`, the default URL is `https://sanjayzorojuro.github.io/portfolio/`.

The workflow publishes `dist/`, which contains the generated HTML and bundled assets. The site's relative paths also work when hosted at a domain root or under a different repository name.

## Edit the portfolio

- `src/projects.ts` contains the six case studies and repository names.
- `src/Profile.tsx` contains the skills and achievements.
- `src/Gallery.tsx` describes project screenshots stored in `public/screenshots/`.
- `src/Motion.tsx` and `src/motion.css` control scroll animation and reduced-motion behavior.
- `src/contact.ts` contains the social and email links.
- `src/main.tsx`, `src/illustration.ts`, and `src/styles.css` contain the shared layout, illustrations, and animations.
- `about/index.html`, `achievements/index.html` and `projects/*/index.html` define the direct page URLs and page metadata.
