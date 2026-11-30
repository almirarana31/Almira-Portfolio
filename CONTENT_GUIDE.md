# Content maintenance

## Add a case study

1. Start with [the draft example](content-private/draft-project.example.json). Keep working material, verification notes and source reports outside the site source if they contain private material. The example itself stays outside `src/` and `public/`.
2. Add a typed entry to `src/content/projects.ts`. Choose a unique, lowercase hyphenated slug and an accurate title, short summary, type and one or more categories from `categories`. Set `published: false` until cleared, then set `published: true`. Use `featured: true` to include it on Home. Set `status`, `role`, `dateLabel`, `updatedAt` and `technologies` where supported. Use the type and status labels to distinguish a concept, a prototype, an internship and a release.
3. Use `sections` as an ordered list of headings and plain-text paragraphs. Add the problem, intended users, your role, implemented features, design decisions, architecture, testing, challenges, outcomes, limitations and next steps as supported. Label proposed features and credit team members. Include the protocol and context for any measured outcomes.
4. Add approved project links to `links` using `label`, `url` and `kind` (`repo`, `demo`, `paper` or `download`). Use HTTPS or a validated local `/downloads/` path for downloads. Open links before building to confirm the destination works for an unauthenticated recruiter.
5. Run `npm run typecheck`, `npm test` and `npm run build`. Open the case study, check the Work filters and confirm the correct home ordering. When changing the initial public inventory, update the corresponding browser assertions.

## Add project media

Place approved screenshots under `public/images/projects/` and reference them as `/images/projects/your-file.webp`. Choose a 16:10 thumbnail crop that keeps relevant interface details legible. Set `thumbnail` for the card and header. Add extra images to `media`. Each entry needs `src`, accurate intrinsic `width` and `height`, useful `alt` and a visible `caption`. Use WebP or AVIF and redact private content before exporting. The `art` field chooses a labelled original illustration while a screenshot is unavailable.

For a local demonstration, add an entry to `videos` with `src`, `title`, `caption`, `width` and `height`. Supply an English WebVTT `captions` path, a text `transcript`, or both. Include meaningful visual context in the transcript. A linking field can point to an approved external demo.

## Add a publication or position

Edit `research`, `education`, `experience` and `skills` in `src/content/profile.ts`. A research entry has an exact `title` and `summary`. Add `authors` in publication order, exact `venue`, numeric `year` and a verified HTTPS `url` such as a DOI resolver when available. Use plain text. Use the existing employment, teaching or leadership groups when adding a role.

## Configure contact, résumé and SEO

- Set `email` to an approved professional address and add approved LinkedIn and GitHub entries as `{ "label": "...", "url": "https://..." }` in `socials`. The public email will support both mailto and copying. Empty settings show an availability message.
- Save an approved, redacted PDF under `public/resumes/`. Add `{ "label": "Download résumé", "src": "/resumes/almira-rana.pdf", "size": "120 KB" }` to `resumes`, using the actual size. An optional `lens` of `product`, `software`, `ai`, `game` or `all` helps order multiple PDFs. Header and hero résumé access appears once a file is configured.
- Set `siteUrl` to the canonical HTTPS origin. For social cards, place an approved public image under `public/images/` and point `socialImage` to its public path. Rebuild to update the metadata, sitemap and crawler rules.
- Open the production preview and verify links, copy feedback, PDF download and responsive rendering. Recheck links and the page source on the authorised host.

## Before publication

| Area | Owner confirmation or material required |
| --- | --- |
| Contact | Approved professional email, LinkedIn and GitHub URLs. |
| Résumé | Approved redacted PDF and optional role-specific versions. The supplied CV was used as a content reference. |
| AI privacy project | Final report, exact timeframe, approved app and repository links, approved media and any publishable metrics with evaluation protocol. |
| PRIVASIMU | Permission for any company material you want to add, including screenshots or internal details. |
| File Butler and TicketNest | Working repositories, verified implementation and release status, and approved screenshots or workflow recordings. Both currently describe design briefs as concepts. |
| Additional projects | Implementation evidence and publication permission for CherryPick, Desktop Pet, Animal Parks, Neonockout and coursework. |
| Research | Exact proceedings entry for each presentation, co-author order, abstract, year, venue and DOI or paper link. The named paper is quoted as listed in the CV. |
| Profile | Confirmation of ongoing roles and enrolments, and an approved headshot if desired. |
| Domain | Chosen HTTPS origin and approved social share image if desired. |
