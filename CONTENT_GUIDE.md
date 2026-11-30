# Content maintenance

## Add a case study

1. Start with [the draft example](content-private/draft-project.example.json). Keep working material, verification notes and source reports outside the site source if they contain private material. The example itself stays outside `src/` and `public/`.
2. Add a typed entry to `src/content/projects.ts` or `src/content/showcase-projects.ts`. Choose a unique, lowercase hyphenated slug and an accurate title, short summary, type and one or more categories from `categories`. Set `published: false` until cleared, then set `published: true`. Use `featured: true` to include it on Home. Set `status`, `role`, `dateLabel`, `updatedAt` and `technologies` where supported. Use the type and status labels to distinguish a concept, a prototype, an internship and a release.
3. Use `sections` as an ordered list of headings and plain-text paragraphs. Add the problem, intended users, your role, implemented features, design decisions, architecture, testing, challenges, outcomes, limitations and next steps as supported. Label proposed features and credit team members. Include the protocol and context for any measured outcomes.
4. Add approved project links to `links` using `label`, `url` and `kind` (`repo`, `demo`, `paper` or `download`). Use HTTPS or a validated local `/downloads/` path for downloads. Open links before building to confirm the destination works for an unauthenticated recruiter.
5. Run `npm run typecheck`, `npm test` and `npm run build`. Open the case study, check the Work filters and confirm the correct home ordering. When changing the initial public inventory, update the corresponding browser assertions.

## Add project media

Place approved screenshots under `public/images/projects/` and reference them as `/images/projects/your-file.webp`. Choose a 16:10 thumbnail crop that keeps relevant interface details legible. Set `thumbnail` for the card and header. Add extra images to `media`. Each entry needs `src`, accurate intrinsic `width` and `height`, useful `alt` and a visible `caption`. Use WebP or AVIF and redact private content before exporting. The `art` field chooses a labelled original illustration while a screenshot is unavailable.

For a local demonstration, add an entry to `videos` with `src`, `title`, `caption`, `width` and `height`. Supply an English WebVTT `captions` path, a text `transcript`, or both. Include meaningful visual context in the transcript. A linking field can point to an approved external demo.

## Add a publication or position

Edit `research`, `education`, `experience` and `skills` in `src/content/profile.ts`. A research entry has an exact `title` and `summary`. Add `authors` in publication order, `venue`, and numeric `year`. Use `link: { url, label }` for a verified HTTPS destination and describe what opens, such as the publisher record or conference programme. Use plain text. Use the existing employment, teaching or leadership groups when adding a role.

## Configure contact, résumé and SEO

- Update `email`, `phone` and `socials` in `site.config.json`. Use international format for the phone number. Social entries use `{ "label": "...", "url": "https://..." }`. Visitors can open or copy the email address and tap the phone number to call.
- Replace `public/resumes/Almira_Rana_Resume.pdf` when updating the public résumé. Update its displayed size in `site.config.json`. An optional `lens` of `product`, `software`, `ai`, `game` or `all` helps order multiple PDFs.
- Replace `public/profile/almira-rana.jpg` to update the Quick View portrait. If the new image has different dimensions, update the image attributes in `src/pages/Info.tsx`.
- Set `siteUrl` to the canonical HTTPS origin. For social cards, place an approved public image under `public/images/` and point `socialImage` to its public path. Rebuild to update the metadata, sitemap and crawler rules.
- Open the production preview and verify links, copy feedback, PDF download and responsive rendering. Recheck links and the page source on the authorised host.

## Before publication

| Area | Owner confirmation or material required |
| --- | --- |
| Contact | Public email, Australian mobile and LinkedIn are configured. |
| Résumé | The supplied PDF is configured. Add role-specific versions when available. |
| AI privacy project | Final report, exact timeframe and any publishable metrics with evaluation protocol. The gallery includes a live capture and a screenshot from the public repository. |
| PRIVASIMU | The portfolio uses the dashboard image from the employer’s public website for context. Obtain approval before adding internal screens or employer files. |
| File Butler and TicketNest | Public repository links and product evidence are included. Add an approved Discord interface capture if you want to show TicketNest’s in-server workflow. |
| Games | Animal Parks links to the Roblox creator profile until a direct experience URL is verified. The Last Department uses the place ID from its project handoff. Confirm any further games before adding them. |
| Research | The ICoICT paper links to its DOI. Update the EECSI presentation’s conference programme link when a verified paper URL is available. |
| Profile | Confirmation of ongoing roles and enrolments, and an approved headshot if desired. |
| Domain | Chosen HTTPS origin and approved social share image if desired. |
