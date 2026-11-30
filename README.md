# Almira Rana’s portfolio

A static React and TypeScript portfolio for Australian technology recruiters. The illustrated homepage, project gallery, optional Explore mode and Quick View offer different ways to reach the same verified work. It uses local content, locally hosted fonts and browser storage for preferences.

## Run locally

Use the latest patch of Node.js 26 LTS and npm. From the project root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and inspect the production output:

```sh
npm run build
npm run preview
```

The build validates content, compiles the client and writes pre-rendered route HTML, metadata and assets to `dist/`. The temporary `.ssr/` directory is a build intermediate. Hosting serves static HTML and the browser handles interactive navigation.

## Quality checks

```sh
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run build
npm run test:e2e
```

Playwright starts a production preview on port 4173. Leave that port available when running tests. Results and current coverage are in [QA_REPORT.md](QA_REPORT.md). The screenshot suite writes to [qa/screenshots](qa/screenshots).

## Deploy to Vercel after owner approval

1. Review the publication checklist in [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Put the approved source and lockfile in a Git repository. Keep private evidence and original CVs outside the public repository.
2. In Vercel, choose **Add New → Project**, import the repository and select the portfolio root. The checked-in configuration specifies the Vite preset, install command `npm ci`, build command `npm run build`, and output directory `dist`. The `engines.node` setting in `package.json` selects Node.js 26.x for new deployments. The intended personal site is suitable for Hobby subject to its usage and plan terms. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) · [Node.js 26 on Vercel](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel) · [Vercel Hobby](https://vercel.com/docs/plans/hobby)
3. When you know the production origin, set `siteUrl` in `site.config.json` and rebuild. It can be the project’s Vercel URL or an owned custom domain. Before that, the build requests no indexing and leaves the sitemap and canonical URLs unset.
4. For a custom domain, add it under the project’s **Settings → Domains**. At your DNS provider, apply the records Vercel shows for the domain. Wait for verification and HTTPS issuance, then check that the canonical hostname matches `siteUrl`. [Vercel custom domain guide](https://vercel.com/docs/domains/set-up-custom-domain)
5. Open a project deep link directly and refresh it. Inspect View Page Source for its route-specific title and canonical URL, then check `/sitemap.xml`, `/robots.txt`, missing routes, missing assets, the favicon and any approved résumé. Spot-check social previews with the destination platform’s preview tool after configuring an approved image.

## Architecture

- `src/content/` holds typed projects, career history and academic content.
- `site.config.json` holds approved public contact, résumé and SEO settings.
- `public/resumes/` holds the downloadable PDF, and `public/profile/` holds the Quick View headshot.
- `src/pages/` and `src/components/` render shared page templates and interactions.
- `scripts/` validates content and emits static HTML, metadata and crawler files.
- `src/components/DeskArt.tsx`, `Workspace.tsx` and `Mascot.tsx` contain the original desk illustrations and the interactive companion. Theme, career lens, mascot visibility and the discovered accessory are saved locally.
- `src/content/skill-evidence.ts` maps individual skills to verified applications and case studies.

The production preview serves clean URLs for generated files and returns a 404 for unknown local routes. The Vercel configuration serves clean URLs and rewrites unknown extensionless paths to the 404 shell. Verify the HTTP status and routing on Vercel after an authorised deployment. Client-side search, filtering, preferences and media controls require JavaScript. The static HTML gives crawlers route-specific content and metadata. Social preview rendering and indexing depend on the configured domain and crawler.
