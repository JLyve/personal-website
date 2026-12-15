# Technical Audit and Launch-Readiness Roadmap

Status: launch audit active in draft PR #19. Created November 5, 2026. Updated December 15, 2026.

This document is the durable record of the website's technical audit: why it began, what has been completed, what remains, and when the deferred work must resume. It prevents the launch-readiness work from being lost while naming, design, and content continue.

## Origin

The owner initiated the audit after reading the Search Engine Land article [“Technical SEO checks for vibe-coded websites”](https://searchengineland.com/technical-seo-checks-vibe-coded-websites-500033). The source URL was supplied by the owner on November 5, 2026.

The resulting audit brief expanded beyond technical SEO to review:

- crawlability, metadata, structured data, links, redirects, and unpublished content;
- Core Web Vitals, JavaScript, Three.js, fonts, images, caching, and mobile performance;
- WCAG 2.2 AA accessibility, keyboard use, reduced motion, touch targets, and responsive behavior;
- dependency security, secrets, deployment configuration, Cloudflare considerations, and future integrations; and
- Astro and TypeScript reliability, maintainability, validation, and safeguards for future AI-assisted changes.

The goal is a technically sound, maintainable personal website, not a perfect audit score or unnecessary infrastructure.

## Current status

Jason completed creative review of Home, About, Notes, and Reading and editorially approved both launch articles on December 15, 2026. The audit is active. The four top-level pages, two articles, approved metadata, and homepage order are implemented in the combined draft preview. Publication, merge, domain setup, and indexing still require their respective approvals.

The audit inspected [draft PR #19 at `f7122de`](https://github.com/JLyve/personal-website/commit/f7122dea10f8318111e05cb86e5330bade56c719) and its [matching Cloudflare deployment](https://5f70c03e.personal-website-alg.pages.dev/). Earlier Reading, About, article, and routing work was used as a baseline. The December 15 update records the technical audit and reconciles the approved scope in the [Creative Brief](CREATIVE_BRIEF.md), [Editorial Guide](EDITORIAL_GUIDE.md), and [Project Guide](PROJECT_GUIDE.md).

## Completed work

### Secure foundation and publication safeguards

Completed in [PR #9](https://github.com/JLyve/personal-website/pull/9):

- upgraded Astro and compatible integrations to patched versions;
- reduced the npm audit result to zero known vulnerabilities;
- removed the unused vulnerable RSS dependency;
- required explicit `draft` or `published` status for Notes and Projects;
- required truthful publication metadata for published Notes;
- excluded drafts from routes, indexes, homepage output, and the sitemap;
- removed the original theme's demonstration Notes and Projects from generated pages;
- removed the obsolete GitHub Pages workflow so Cloudflare Pages is the only deployment route; and
- integrated these safeguards with the Curiosity Engine preview design.

### Pre-launch search lock

Completed in [PR #10](https://github.com/JLyve/personal-website/pull/10):

- set the launch switch in `site.config.mjs` to `SITE_INDEXING_ENABLED = false`;
- added `noindex, nofollow, noarchive, nosnippet` to every page;
- added the matching Cloudflare `X-Robots-Tag` response header;
- blocked crawlers through `robots.txt`;
- suppressed the XML sitemap while the site is unfinished; and
- added `npm run check:search` to detect accidental search-visibility changes.

### Verified baseline

- `npm ci` succeeds from the lockfile.
- Astro and TypeScript checks report no errors, warnings, or hints.
- The static production build succeeds.
- The baseline through PR #13 generates Home, About, Notes, Projects, and `robots.txt`. The November 30 Notes review proposes redirecting the legacy Projects route to Notes.
- Canonical URLs use the configured Cloudflare production address.
- Cloudflare production deployment is working.
- Theme license and attribution remain intact.

## December 15 launch audit

### Mandatory launch blockers

| Area | Finding and evidence | Recommended solution and acceptance check |
| --- | --- | --- |
| **Release build and publication** | The current ordinary build serves four top-level pages and the custom 404. It hides the Reading nav and excludes both preview-status articles. The Reading essay still lives in the review fixtures. Magnolia's published Note requires a real date. Its data note describes the Google Search Console reporting, but the private exports and any applicable clearance for public use weren't verified. | After authorization, promote exactly the two approved entries using the normal Reading collection and Magnolia's actual publication date. Verify Magnolia's figures and scope against existing records privately. Check all six normal-build routes, both full bodies, the approved homepage order, Reading nav, metadata, exclusions, and search blocking. Repeat on the exact deployed release revision. |
| **Accessibility and usability** | Draft PR #19 adds the missing Magnolia main landmark, site-wide **Skip to content**, a wrapping fallback for enlarged Magnolia titles, and a control for continuous decorative motion. | Approve the motion control visually and complete the physical iPhone and VoiceOver checklist below. Keep the full WCAG 2.2 AA gate open until the required checks and any material findings are closed. [Bypass Blocks](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html) · [Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) |
| **Final performance review** | The mobile Lighthouse discrepancy was traced to a layout event before the first visible paint, shortly after Chrome resized the emulated viewport. No post-paint layout shifts appeared in the inspected Home traces. | Keep the approved Home layout. Check layout, loading, and touch responsiveness on a physical phone against the final release build. [Core Web Vitals](https://web.dev/articles/vitals) |
| **Custom domain and search cutover** | Queries for the intended apex and `www` returned DNS name-not-found. The draft uses the configured Pages production host for canonicals and structured data. An isolated alternate-`SITE_URL` build proved that canonicals and person IDs follow configuration. | Confirm domain control and authorize setup. Configure the custom domain and `SITE_URL=https://jasonlyvers.com`, then verify HTTPS, apex and `www` handling, the path-preserving production Pages hostname redirect, both Projects aliases, and all six canonicals with the lock on. Verify the sitemap on the separately approved indexing change. [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Redirect the Pages hostname](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/) |
| **Final operational sign-off** | Cloudflare account settings and deployed Node version, GitHub alerts, full-history credential scanning, final domain response headers, and the production sitemap remain open. | Verify the account settings with authorized access, scan Git history, repeat the dependency and header checks on the release build, and complete domain and indexing checks in the authorized sequence. |

### Keyboard and Home performance follow-up

- **Keyboard bypass.** The first keyboard stop is **Skip to content**. Enter focuses the main content landmark, and Tab continues beyond the primary navigation. The link appears when focused and takes up no page space. Chrome and WebKit passed at 390 and 1440 CSS px on the six launch routes and 404. Magnolia also passed without JavaScript at 320 px. Chrome axe scans found zero detected A/AA violations in those 14 local checks. [W3C skip-link technique](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)
- **Home performance.** The original 412 px trace recorded the movement 1.31 seconds before the page first painted. Fresh Lighthouse traces at 390, 412, and 430 CSS px repeated the pattern. Each raw event followed a resize of Chrome's emulated viewport by 10–15 ms and preceded the first visible paint. Lighthouse counted the raw event in some runs. The filmstrips and direct throttled browser checks showed no visible jump. The homepage layout and typography carry forward. Physical-device verification remains open. [Lighthouse metric implementation](https://github.com/GoogleChrome/lighthouse/blob/v13.8.0/core/computed/metrics/cumulative-layout-shift.js) · [CLS guidance](https://web.dev/articles/cls)
- **Release protections.** Astro diagnostics, the normal and combined builds, and both search checks passed. The review build retains both article texts and the approved homepage order. The normal build continues to hold both articles while they have preview status.

### Enlarged text and motion control

- The earlier 390 CSS px text enlargement test placed the end of “Information” at 431 px on Magnolia. The article title and collection card titles can now wrap long words when needed, and the desktop navigation can wrap when enlarged. The reviewed copy and default layout carry forward.
- **Pause motion** is a text button in the shared footer. A visible **Motion controls** link below the header follows **Skip to content** in the keyboard order. It jumps straight to the button and sets focus. The link is available from the first screen and stays in reach on long pages. Decorative loops on Home, About, Reading, and Magnolia pause and resume together. The browser remembers the choice across pages and reloads when storage is available. The device’s reduced-motion setting takes priority. With JavaScript off, the continuous decorations stay paused.
- The footer button and its visible shortcut provide the pause mechanism required by WCAG **2.2.2**. The W3C’s G186 technique illustrates placing the control itself at the top or next to the moving content. This footer treatment provides comparable access through an early, persistent shortcut. The release checks still include the physical iPhone and VoiceOver pass. [Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [W3C technique G186](https://www.w3.org/WAI/WCAG22/Techniques/general/G186)
- Chrome and WebKit verified the second Tab stop, Enter focusing the footer button, and Enter or Space pausing and resuming on all six launch pages and the custom 404 at 390 and 1440 CSS px. A touch activation midway through Magnolia reached the footer directly. Browser Back returned to the previous reading position in both engines. The saved preference carried to Reading and through a reload. The device preference still takes priority.
- The button and shortcut each have a **44 CSS px** target and a **2 px** focus outline. The shortcut text measured **9.35:1** against its background. The footer text measured at least **9.37:1** in sampled mobile views of Home, About, and Magnolia. Magnolia still fit the 390 CSS px enlarged-text test. Chrome axe reported zero detected A/AA violations in 14 desktop and mobile scans covering these routes.
- Astro diagnostics, both builds, and both search-blocking checks passed. The rendered article text and standard reading layout match the earlier preview across the sampled widths.
- The review covers WCAG 2.2 **1.4.3** text contrast, **1.4.4** text resize, **1.4.10** reflow, **1.4.12** text spacing, **2.1.1** keyboard access, **2.2.2** pausing motion, **2.4.7** visible focus, **2.4.11** unobscured focus, **2.5.8** target size, and **4.1.2** accessible names and states as they apply to these changes. The targeted browser tests cover only these flows. The entire site still needs the remaining release checks. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

#### Physical iPhone and VoiceOver checklist

Open the latest Cloudflare preview linked at the top of [draft PR #19](https://github.com/JLyve/personal-website/pull/19) in Safari on an actual iPhone.

1. **Layout.** Open the Magnolia article from Notes. Increase the size to **200%** using Safari’s Page Menu. Check that every word of the headline stays visible and the Menu still works. Rotate once and check again. [Safari Page Zoom](https://support.apple.com/guide/iphone/customize-your-safari-settings-iphb3100d149/ios)
2. **Motion.** Open Magnolia and tap **Motion controls** below the header. Safari should jump directly to **Pause motion** in the footer. Tap it, use Safari Back to check that your reading position returns, then open Reading and check that its stars stay still. Use the shortcut again and reload. The footer should still offer **Resume motion**. Tap it, then check that motion returns.
3. **Device preference.** Turn on **Reduce Motion** in **Settings › Accessibility › Motion**. Tap **Motion controls** and check that the footer says **Motion off** and the decoration stays still. Restore your original setting after checking. [Apple Reduce Motion](https://support.apple.com/en-us/111781)
4. **VoiceOver.** Turn it on in **Settings › Accessibility › VoiceOver**. On Magnolia, swipe right through the page controls to **Motion controls** and double-tap. Focus should move to **Pause motion** in the footer. Activate it, then swipe away and back to check that it reads **Resume motion**. On Reading, check the essay link says **Read the essay: You Can Always Come Home** and opens the essay. Restore your original VoiceOver setting and page size. [Apple VoiceOver setup and practice](https://support.apple.com/guide/iphone/turn-on-and-practice-voiceover-iph3e2e415f/ios)

Record the iPhone model, iOS version, and a pass or issue for each step. For any issue, include the page, what you saw or heard, and the step where it occurred.

### Recommended pre-launch improvements

- **Patch the dependency chain in a focused PR.** Fresh `npm audit` flagged four moderate package entries with five underlying advisories, including Astro and the SVGO selector chain. The Node image endpoint is absent from the static site, dynamic tags use fixed element choices, and SVG inputs are repository-controlled. The audit identified no exposed runtime path. npm proposed Astro **7.5.1**, which requires Node **22.23.4+**. Confirm Cloudflare’s runtime, regenerate the lockfile, and rerun build, route, search, and advisory checks. [Astro image endpoint](https://github.com/advisories/GHSA-r3h5-4585-7x3w) · [Astro dynamic tags](https://github.com/advisories/GHSA-mh32-jxcr-mh9f) · [Selector injection](https://github.com/advisories/GHSA-4x64-245j-54h4) · [Parser](https://github.com/advisories/GHSA-2xp8-p559-r942) · [Serializer](https://github.com/advisories/GHSA-9j36-46c5-8qff)
- **Review security headers and external resources.** The sampled HTML sent `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`. It had no Content Security Policy, frame protection, Permissions Policy, or HSTS. Scope a report-only content policy around the existing styles, scripts and fonts, then decide whether to enforce it. Assess frame protection and check HSTS on the custom domain after HTTPS is stable. Browser requests included Google Fonts and no third-party scripts. Consider self-hosting if it improves layout stability or privacy. [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- **Add a small release smoke check.** The repository has `npm run check:search` and Cloudflare build reporting. There is no tracked GitHub Actions workflow, Dependabot configuration, or sitewide regression test. Add route, canonical, metadata, link, homepage order, draft-leakage, and sitemap assertions. Run a short edge check for redirects, 404s, and headers. Confirm or add dependency monitoring.
- **Provide a mobile navigation fallback.** With JavaScript disabled, the menu stayed hidden and the homepage identity was the only visible navigation link. Consider progressive enhancement so a failed script leaves the top-level routes reachable.

### Optional post-launch improvements

- Monitor crawl errors, broken links, and real-user Core Web Vitals once the domain has sufficient traffic. [Google Core Web Vitals report](https://support.google.com/webmasters/answer/9205520)
- Remove or isolate legacy theme assets and preview-only paths in a separate cleanup. Astro emits a roughly **495 KiB** minified Three.js chunk. No launch page requested it in the audited loads, and the separate legacy cursor script still registers handlers on the editorial pages. Keep the MIT license and attribution.
- Consider additional article-image crops only when relevant and approved. The social images already serve their approved purpose. [Google Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article)

### Decisions requiring owner approval

1. Review and approve the motion control’s placement, appearance, and wording in the draft preview.
2. Authorize setup for the intended `jasonlyvers.com` address and confirm access where needed.
3. Confirm when the articles may go live, including the actual Magnolia publication date, and provide or confirm the private evidence for its reporting and any needed clearance. Approve the merge on the final locked release candidate.
4. Approve indexing separately after the deployment on the public domain is verified.

The name, creative baseline, homepage order, metadata, share cards, and both article texts are settled.

### Checks already satisfied

| Area | Verified at the audited revision |
| --- | --- |
| **Build and content** | A fresh `npm ci`, Astro diagnostics (**0 errors, warnings or hints**), normal, combined, and alternate-canonical builds, and all three pre-launch search checks passed. Both rendered article bodies match the preceding reviewed preview byte for byte. The combined output excludes the unrelated fixtures and comparison routes. Home features the Reading essay first and Magnolia second. |
| **Routes and search blocking** | All six preview routes returned **200**. Both Projects URLs returned a single **301** to `/blog/`. Missing root, Notes and Reading pages, and probed fixture URLs returned **404**. Unslashed top-level index paths returned **308** to their slash form. Probed internal links resolved. The six pages had `noindex` in both HTML and HTTP headers. `robots.txt` disallowed crawling and both sitemap probes returned **404**. The lock applies to search discovery and the URLs are directly reachable. [Google’s noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| **Metadata, cards and schema** | The six rendered titles, descriptions, share metadata and canonicals match the approved implementation. All six share images returned **200**, PNG, at **1200 × 630**. Both articles use Jason's name and the same canonical About person ID. About's `sameAs` exactly matches both visible LinkedIn links. The Reading essay's book node credits Paulo Coelho. Both articles omit publication and modification dates. The Schema.org Markup Validator reported **0 errors and 0 warnings on all six** rendered snippets. |
| **Accessibility and responsive layout** | Chrome and WebKit layout checks at **320, 360, 390, 430, 768, and 1440 CSS px** and the 320 px text-spacing stress check found no tested horizontal overflow. Axe found **0 detected A/AA violations in 14 scans** across the six pages and 404 at 390 and 1440 px. One H1 per page. Forward and reverse keyboard focus checks found no fully obscured content links at 320, 390, or 1440 px. Mobile Menu opens by keyboard and touch, Escape returns focus to Menu, and the Reading link reaches the essay. At 390 px the Menu and visible navigation targets were at least 44 CSS px tall. Reduced motion stopped the observed loops. |
| **Performance** | Cold Lighthouse mobile LCP, the main content load metric, was **1.66–2.03 s** across the six initial route runs. Non-Home mobile layout shift was **0.000–0.003**, including the Reading repeat. Desktop Home and essay layout shift measured **0.030** and **0.003**. Home total blocking time was **0 ms** in two Lighthouse runs, with one **1,171 ms** outlier. In four throttled direct Chrome runs, Home's Menu interaction measured **64–88 ms** at 390–412 px. This is targeted lab interaction evidence rather than real-user INP. |
| **Operational safeguards** | The audited checkout had no matches for common credential patterns and no tracked environment or key files were identified. The build is static and no external scripts were observed on launch routes. The security review also identified the account and full-history checks that remain open. |

#### Rendered schema evidence

| Page | Schema.org type | Result on the locked preview |
| --- | --- | --- |
| Home | [WebSite](https://schema.org/WebSite) | Pass. Site name and canonical URL match. Site-name signal; no standalone Rich Results Test feature. |
| About | [ProfilePage](https://schema.org/ProfilePage) | Pass. Main entity is Jason's [Person](https://schema.org/Person) with the canonical About ID, portrait and exact LinkedIn URL. Google profile-page feature applies for further validation. |
| Notes | [CollectionPage](https://schema.org/CollectionPage) | Pass. Canonical URL and name match. No standalone Google rich-result feature. |
| Reading | [CollectionPage](https://schema.org/CollectionPage) | Pass. Canonical URL and name match. No standalone Google rich-result feature. |
| Magnolia | [BlogPosting](https://schema.org/BlogPosting) | Pass. Headline, author, page and editorial fields match. Publication date withheld until confirmed. |
| Alchemist essay | [Article](https://schema.org/Article) | Pass. Jason is the essay author. The subject is the [Book](https://schema.org/Book) by Paulo Coelho. Publication date withheld. [Publisher reference](https://www.harperreach.com/products/collins-readers-the-alchemist-paulo-coelho-9780007155668/) |

Pass includes the local and hosted markup comparison and [Schema.org Markup Validator](https://validator.schema.org/) code-mode results with zero errors and warnings across all six pages. [Google Rich Results Test](https://search.google.com/test/rich-results) accepted the code for About and both articles, then returned “Something went wrong” and “Log in and try again” without results. Retry in an authorized signed-in session on the final candidate. The article date and representative image are Google recommendations. Include only approved facts and assets. [Google ProfilePage guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page) · [Google Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article)

### Verification limits

- No real-user Core Web Vitals for the intended domain, physical-device assistive-technology session, private Search Console exports, account-level registrar or Cloudflare access, or production indexing test was available. The Magnolia figures as printed reconcile after rounding. The underlying reports and permissions still need a private check.
- LinkedIn blocked the automated request. The visible and structured URLs match the owner-provided address. The publisher's product page confirmed title and author through retrieved search evidence. A live request from the audit shell timed out. The three Magnolia destinations and theme attribution returned HTTP 200.
- Automated contrast tests were inconclusive on some gradient-backed Home text. Targeted color checks and the prior Reading and About checks are evidence toward the manual visual review.

### Prioritized implementation plan

1. Verify the keyboard fixes on a physical device and finish the accessibility and performance checks with the search lock on. The draft fixes the bypass issue and the follow-up explains the Home metric discrepancy.
2. Patch dependencies, add focused regression checks, verify hosting settings, and prepare the approved domain and redirects. Finish the private Magnolia evidence review.
3. After publication authorization and timing, build the ordinary six-page release candidate. Recheck the articles, dates, URLs, metadata, search lock, exclusions, and deployment behavior. Present that locked candidate for merge approval.
4. Verify the authorized release on the public domain with indexing off. Use a separate approved indexing change, verify production headers, robots rules, canonicals and sitemap, then submit the sitemap and monitor.

## Mandatory launch gates

- [x] Permanent site name, launch creative review, and editorial approval of both article texts.
- [x] Six combined preview routes, redirects, 404s, and search lock.
- [x] Approved metadata, share cards, and rendered structured data in locked-preview comparisons.
- [ ] Approve the motion control’s appearance and complete the physical iPhone and VoiceOver checklist.
- [ ] Finish accessibility, mobile and assistive-technology checks and resolve material findings.
- [x] Reconcile the conflicting Home layout-shift results in the lab.
- [ ] Verify performance and interaction on a physical mobile device and the final release build.
- [ ] Close the dependency, hosting, external-resource, and credential reviews.
- [ ] Confirm domain control and verify final canonicals, HTTPS and redirects with search blocking on.
- [ ] Finish publishing checklists, confirm release timing and authorization, and verify the final ordinary build and deployment candidate.
- [ ] Obtain explicit merge approval and verify the deployed production revision.
- [ ] Obtain separate indexing approval, review the dedicated search change, and verify production search policy and sitemap before submission.

After launch, retain this roadmap as the historical record and transfer recurring checks to the existing project maintenance guidance.
