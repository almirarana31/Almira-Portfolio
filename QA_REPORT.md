# Portfolio QA report

**Review date** 30 November 2026 (Australia/Sydney)

**Environment** Windows, Node 22.23.5 for final lint, type checking, tests and builds. A clean lockfile install also ran on Node 26.13.0 with npm 11.20.0. Browser coverage used Playwright 1.65.1 with headless Chromium 159. Firefox, WebKit, physical devices and screen readers were outside the exercised browser matrix.

## Initial build verification

- **Build and dependency check passed.** A clean install from the lockfile completed, npm’s advisory check reported zero vulnerabilities, and the final Node 22 build produced ten public route pages plus a 404, local styles, scripts, fonts, font licences and crawler settings in `dist/`.
- **Automated checks passed.** ESLint, strict TypeScript, eight Vitest/React Testing Library tests and 18 Chromium Playwright tests. The Playwright count includes two screenshot runs and two axe runs over ten pages each.
- **Configured integrations passed in an isolated build.** A synthetic image, PDF, email and HTTPS origin exercised optional controls and metadata. The real build uses empty contact, résumé and origin settings until approval.
- **Manual review passed.** Reviewed six full-page screenshots and inspected dark-mode mobile focus, the navigation overlay, and the empty search state. The four-card desktop Work grid and mobile hero were refined after inspection.

## Acceptance coverage

| ID | Result | Evidence |
| --- | --- | --- |
| NAV-01 | Pass, local | Opened and refreshed all ten public routes. Tested a cross-page education anchor and keyboard focus on its destination. |
| NAV-02 | Pass | Opened the mobile menu by keyboard, navigated from it and confirmed Escape restored focus to its trigger. Visually inspected the dark overlay and focus outline. |
| NAV-03 | Pass, local | Unknown route and draft slug returned a useful 404. Recovery links lead to Work and Home. |
| PRJ-01 | Pass | Searched by project content and methods, combined category and status, checked unique results, cleared filters and recovered from zero results. |
| PRJ-02 | Pass | Loaded a shared URL directly. Browser Back and Forward restored category and query state. |
| PRJ-03 | Pass, current content | Opened and refreshed all four case studies, inspected breadcrumbs and related work, and exercised the return link. Project source or demo URLs await approval. |
| PRJ-04 | Pass | Each case has a labelled illustration fallback. Missing optional metadata does not leave empty controls or broken image tags. |
| PRJ-05 | Pass | An isolated source draft containing a unique marker returned 404 and was absent from compiled browser JavaScript and the sitemap. |
| REC-01 | Pass | Exercised all five lenses, All work, persistence, URL precedence and AI project ordering. Project visibility persisted across all lenses. |
| UI-01 | Pass | Checked system dark, explicit light and dark, and persistence across refresh. Inspected the pre-rendered theme bootstrap path. |
| UI-02 | Pass | Emulated reduced motion and checked full monogram opacity without the entrance fade. |
| UI-03 | Pass, tested dimensions | Checked 320×844, 390×844, 768×1024 and 1440×900, plus 200% root text size at 768px. No horizontal page overflow on Home, Work, the AI case study or Contact in those checks. |
| A11Y-01 | Pass, tested flows | Verified skip link focus, active destination, navigation, and opening a mobile menu and case study using keys. Screen-reader testing remains outstanding. |
| A11Y-02 | Pass, fixture | Opened a captioned native gallery dialog by keyboard. Tab and Shift+Tab stayed in the modal/browser focus cycle, Escape dismissed the dialog and focus returned to the trigger. |
| A11Y-03 | Pass, automated | Axe reported zero violations for the selected WCAG 2.x tags across ten routes in both themes. Lighthouse also audited representative pages. |
| CV-01 | Pass, fixture and fallback | Browser downloaded the expected filename and exact bytes for a synthetic PDF. Unit tests checked role-based ordering. The public build hides download access while the approved PDF is missing. |
| CONTACT-01 | Pass, fixture and fallback | Clipboard write/read and status feedback passed in Chromium with a synthetic address. Component tests checked mailto, success and failure messaging. The public build shows availability text while no professional email is approved. |
| PET-01 | Out of scope | The companion was optional and was deferred. |
| SEO-01 | Pass locally, live preview pending | Verified route-specific HTML and titles in HTTP responses, readable deep links with JavaScript off and 404 crawler settings. The configured fixture checked canonical, Open Graph image and sitemap exclusion of drafts. The owner-review build requests no indexing. Actual social previews require a live domain and approved image. |
| SEC-01 | Pass for reviewed output | Inspected the distribution inventory, case-study markup and bundle exclusion fixture. No original CVs, private evidence, tokens or external runtime calls were added. Missing asset URLs return 404 locally. Vercel security headers are configured and await live verification. |
| BUILD-01 | Pass | Clean install, lint, typecheck, eight unit/component tests, production build and 18 browser cases. The Vite development entry point also passed a direct case-study and navigation smoke check. |
| DEP-01 | Pass locally, live host pending | Preview directly served and refreshed routes and assets. Vercel configuration follows the Vite static deployment setup. A live Vercel deployment, TLS and actual edge rewrite responses remain unverified. |

## Lighthouse mobile

Lighthouse 13.6.0, default mobile profile and simulated throttling, headless Chromium 159, local production preview.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 100 | 100 | 100 | 63 | 0.9 s | 0.014 | 10 ms |
| Work | 100 | 100 | 100 | 63 | 0.9 s | 0.001 | 10 ms |
| AI privacy case study | 100 | 100 | 100 | 63 | 1.0 s | 0 | 0 ms |

The owner-review build failed the crawlability audit as intended because its production origin is unset and its robots policy disallows crawling. An earlier isolated run with an HTTPS origin configured scored 100 for SEO on Home, with crawlability passing. No public crawler or social platform was used to verify the unpublished site.

These are local lab measurements. The SEO crawl gate remains on in the owner-review build. Configure the chosen HTTPS origin and verify metadata and crawler responses on the authorised host before indexing.

## Defects fixed during QA

- Production preview initially served the SPA HTML with HTTP 200 for a missing image. It now serves generated route files by clean URL and returns HTTP 404 for missing assets and unknown pages. Tests also select the status filter by its accessible combobox role.
- Lighthouse identified a wordmark label mismatch. The accessible label now includes the visible “AR.” text. The axe sweep includes WCAG 2.1 Level A tags.
- Lighthouse detected a skipped heading level on Work and a case-study layout shift of 0.109 during the transition from HTML to React. Work cards now follow the page heading at level two, and React hydrates existing markup. The final case-study measurement had zero layout shift.
- An isolated draft with module side effects reached the first trial bundle. The project schema now lives separately from the source collection. The browser receives only the published items injected during the build.
- The first desktop Work grid left a single card on the second row. A two-by-two layout now fits the four case studies. The mobile hero illustration is shorter, and the search focus indicator follows the full field.
- The default Playwright preview shutdown stalled on Windows. The test command now starts and tears down a direct child preview process.

## Reproduce

1. Install from the lockfile, then run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`.
2. Run `npx playwright install chromium` and `npm run test:e2e`. The runner starts its own preview on port 4173 and writes the screenshots below.
3. For a manual check, run `npm run preview`, open Home at 390×844, switch to Dark, Tab into the menu and dismiss it with Escape. Open Work, search for a phrase with no match, clear the filters and open a case study. Repeat at desktop width and check the persistent theme.
4. To exercise the optional controls with approval, use an isolated local copy with an approved or synthetic test image, professional email, PDF and HTTPS configuration. Check canonical markup, sitemap, native dialog focus, clipboard feedback and the downloaded bytes. Keep test fixtures out of the deployable directory.
5. To repeat the mobile Lighthouse run, start a production preview and run Lighthouse against `/`, `/projects` and `/projects/ai-privacy` using its default mobile emulation, simulated throttling and the four audit categories listed above.

## Screenshot evidence

| Page | Desktop 1440×900 | Mobile 390×844 |
| --- | --- | --- |
| Home | [Desktop Home](qa/screenshots/desktop-home.png) | [Mobile Home](qa/screenshots/mobile-home.png) |
| Work | [Desktop Work](qa/screenshots/desktop-work.png) | [Mobile Work](qa/screenshots/mobile-work.png) |
| AI privacy case study | [Desktop case study](qa/screenshots/desktop-case-study.png) | [Mobile case study](qa/screenshots/mobile-case-study.png) |
| Experience | [Desktop experience](qa/screenshots/desktop-experience.png) | [Mobile experience](qa/screenshots/mobile-experience.png) |

## Project evidence update

The evidence update added genuine product images. The Lighthouse figures above are from the initial owner-review build.

- AI Privacy uses the [public project README](https://github.com/almirarana31/ai-privacy) and a Chromium capture of the [live playground](https://ai-privacy-frontend.vercel.app).
- File Butler uses three screenshots published in its [public project repository](https://github.com/almirarana31/File-Butler).
- TicketNest uses a capture of the [project’s transcript renderer](https://github.com/almirarana31/TicketNest-v2.0/blob/main/ticketnest/transcripts.py). It ran offline with fictional messages and identifiers. The capture shows the exported document.
- PRIVASIMU uses the dashboard image from its [official public website](https://www.privasimu.com/). Its caption identifies it as product context.

The updated build passed lint, type checking, eight unit and component tests, and 19 Chromium tests. The browser suite checks the three GitHub link destinations in the portfolio, image decoding, gallery dismissal and focus return, and the dashboard image on the Experience page.

## Game and software additions

Pocket Companion uses native project screenshots. CherryPick was captured from the actual Chrome extension in a fresh browser profile. Animal Parks uses store artwork made from in-game captures, The Last Department uses labelled promotional art, and The Ward uses screenshots from the team presentation. The Last Department link uses its documented place ID. Animal Parks links to the creator profile while its direct experience URL awaits verification.

## Creative redesign

The redesign retains the nine project case studies, published research links, experience records and Node.js 26 static build. Quick View has its own pre-rendered route and is available in the main navigation. The résumé control leads to Quick View’s résumé area, where the existing availability message is shown while no approved public PDF is configured.

| Area | Verification |
| --- | --- |
| Workspace | Checked labelled navigation objects, keyboard and pointer movement of the bounded star, reset, the coffee interaction and mascot accessory. |
| Mascot | Checked the reaction and recommendation, visibility after refresh, focus after hiding and restoring, and reduced-motion behaviour. Cursor tracking only runs for a fine pointer with motion enabled. |
| Work | Checked URL filters, history, overview expansion and switching between Gallery and Explore mode. The conventional gallery and case links remain available. |
| Skills and milestones | Checked the skill evidence and case links, and expanded the Netherlands education milestone. The experience timeline includes the existing Australian and Indonesian roles. |
| Quick View | Checked direct navigation, the résumé anchor, career discipline selection and related case links. The existing optional résumé download component has unit coverage using a fixture. |
| Responsive and static | Checked 320, 390, 768 and 1440 px widths, 200% text sizing, JS-disabled case links, and pre-rendered route metadata. The redesigned site retains the existing static Vercel configuration. |
| Visual review | Checked the desktop, tablet and mobile compositions. Moved the reset control clear of Pip’s speech bubble, corrected dark case detail contrast and wrapped long skill labels at enlarged text sizes. |

### Redesign screenshots

| Screen | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Home | [Desktop](qa/screenshots/desktop-home.png) | [Tablet](qa/screenshots/tablet-home.png) | [Mobile](qa/screenshots/mobile-home.png) |
| Work | [Desktop](qa/screenshots/desktop-work.png) | [Tablet](qa/screenshots/tablet-work.png) | [Mobile](qa/screenshots/mobile-work.png) |
| Explore | [Desktop](qa/screenshots/desktop-explore.png) | [Tablet](qa/screenshots/tablet-explore.png) | [Mobile](qa/screenshots/mobile-explore.png) |
| Case study | [Desktop](qa/screenshots/desktop-case-study.png) | [Tablet](qa/screenshots/tablet-case-study.png) | [Mobile](qa/screenshots/mobile-case-study.png) |
| Experience | [Desktop](qa/screenshots/desktop-experience.png) | [Tablet](qa/screenshots/tablet-experience.png) | [Mobile](qa/screenshots/mobile-experience.png) |
| Quick View | [Desktop](qa/screenshots/desktop-quick-view.png) | [Tablet](qa/screenshots/tablet-quick-view.png) | [Mobile](qa/screenshots/mobile-quick-view.png) |

### Redesign verification results

The Node.js 26 production build, lint, type checking, eight unit and component tests, and 23 Chromium browser tests passed. The browser suite includes light and dark axe scans across the public routes and Explore mode. An Edge 158 smoke test opened a game case study through the illustrated map. A 390 px touch smoke test verified the sticker, coffee interaction and onward Games navigation. The coffee message now appears below the workspace, leaving the destination controls available.

Mobile-default Lighthouse 13.6.0 results from local production preview:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 99 | 100 | 100 | 66 | 0.9 s | 0 |
| Work | 100 | 100 | 100 | 66 | 0.9 s | 0.001 |
| Quick View | 100 | 100 | 100 | 63 | 0.9 s | 0.016 |

The review build still disables indexing while the production origin is unset. The scope of this run was local Windows, Chromium and Edge. Firefox, WebKit and the live Vercel deployment were outside the browser and deployment checks.
