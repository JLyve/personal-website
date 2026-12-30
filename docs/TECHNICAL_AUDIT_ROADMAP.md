# Technical Audit and Launch-Readiness Roadmap

Status: six-page release live; initial launch gates complete; production-only indexing enabled and verified December 21, 2026. Created November 5, 2026. Updated December 30, 2026.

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

Jason completed creative review of Home, About, Notes, and Reading and editorially approved both launch articles on December 15, 2026. On December 17, 2026, he reported that all five final physical iPhone checks passed and explicitly approved merging PR #19 and publishing its six pages to `jasonlyvers.com` once the pre-publication checks passed. The ordinary build uses the approved homepage order and December 17, 2026 as Magnolia's publication date. PR #21 deployed the locked safeguards at `4666c75`. Jason subsequently approved indexing the six pages on the production apex only. [PR #22](https://github.com/JLyve/personal-website/pull/22) merged at `890fc2925faac84a0bdcfd03bb8d857c3abb0dba`; the production deployment and indexing policy were verified on December 21. All six approved apex pages returned 200 with self-canonicals and index/follow, robots.txt permits crawling, and the sitemap lists exactly the six canonical URLs. The deployment alias sends HTTP noindex and the branch preview remains fully locked. The owner then separately authorized Google and Bing verification and sitemap submissions; both ownership checks and submissions completed December 22. Search-engine processing and actual indexing remain unconfirmed. See the Project Guide for ongoing discovery and measurement policy.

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
| **Release build and publication** | Draft PR #19's ordinary build produces six launch pages, the custom 404, and Reading navigation through the normal collections. Magnolia uses the confirmed December 17 date. The Reading essay retains age 49 and its existing date handling. | Obtain publication and merge approval on the locked candidate. Verify the exact deployed revision, articles, redirects, metadata, fixtures, and search lock on the public domain. |
| **Accessibility and usability** | Draft PR #19 adds the missing Magnolia main landmark, site-wide **Skip to content**, a wrapping fallback for enlarged Magnolia titles, and a control for continuous decorative motion. | Jason approved the footer appearance and reported passing all five physical iPhone accessibility checks, including VoiceOver. Codex verified the browser checks separately. Carry this approved behavior into the final release build and check for regressions. [Bypass Blocks](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html) · [Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) |
| **Final performance review** | The mobile Lighthouse discrepancy was traced to a layout event before the first visible paint, shortly after Chrome resized the emulated viewport. No post-paint layout shifts appeared in the inspected Home traces. | Keep the approved Home layout. Check layout, loading, and touch responsiveness on a physical phone against the final release build. [Core Web Vitals](https://web.dev/articles/vitals) |
| **Custom domain and search cutover** | The apex serves HTTPS. Both host redirects preserve paths and queries, and development previews remain reachable. The release build uses `https://jasonlyvers.com` for canonicals, structured data, and production social URLs. The existing production build still emits the earlier Pages canonicals. | After authorization, verify all six pages on the public domain, both Projects aliases, real 404s, metadata, and indexing protection. Verify the sitemap as part of the separately approved indexing change. [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Redirect the Pages hostname](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/) |
| **Final operational sign-off** | The credential scan, static headers, and automated release checks passed. GitHub's dependency graph, Dependabot alerts, secret scanning, and push protection are on. Jason approved Astro **7.5.1** and accepted the three remaining moderate SVG build advisories under the documented safeguards. | Keep monitoring active and recheck the advisories before release. Verify production's actual Node version, final headers, routes, and the separately approved sitemap and indexing changes on the public domain. |

### Keyboard and Home performance follow-up

- **Keyboard bypass.** The first keyboard stop is **Skip to content**. Enter focuses the main content landmark, and Tab continues beyond the primary navigation. The link appears when focused and takes up no page space. Chrome and WebKit passed at 390 and 1440 CSS px on the six launch routes and 404. Magnolia also passed without JavaScript at 320 px. Chrome axe scans found zero detected A/AA violations in those 14 local checks. [W3C skip-link technique](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)
- **Home performance.** The original 412 px trace recorded the movement 1.31 seconds before the page first painted. Fresh Lighthouse traces at 390, 412, and 430 CSS px repeated the pattern. Each raw event followed a resize of Chrome's emulated viewport by 10–15 ms and preceded the first visible paint. Lighthouse counted the raw event in some runs. The filmstrips and direct throttled browser checks showed no visible jump. The homepage layout and typography carry forward. See the owner-reported final device results below. [Lighthouse metric implementation](https://github.com/GoogleChrome/lighthouse/blob/v13.8.0/core/computed/metrics/cumulative-layout-shift.js) · [CLS guidance](https://web.dev/articles/cls)
- **Release protections.** Astro diagnostics, the normal and combined builds, and both search checks passed. Both article bodies and the approved homepage order carry forward. The earlier normal build held both articles while they had preview status. The final ordinary build includes both approved articles.

### Enlarged text and motion control

- The earlier 390 CSS px text enlargement test placed the end of “Information” at 431 px on Magnolia. The article title and collection card titles can now wrap long words when needed, and the desktop navigation can wrap when enlarged. The reviewed copy and default layout carry forward.
- **Pause motion** is a text button in the shared footer. A visible **Motion controls** link below the header follows **Skip to content** in the keyboard order. It jumps straight to the button and sets focus. The link is available from the first screen and stays in reach on long pages. Decorative loops on Home, About, Reading, and Magnolia pause and resume together. The browser remembers the choice across pages and reloads when storage is available. The device’s reduced-motion setting takes priority. With JavaScript off, the continuous decorations stay paused.
- The footer button and its visible shortcut provide the pause mechanism required by WCAG **2.2.2**. The W3C’s G186 technique illustrates placing the control itself at the top or next to the moving content. This footer treatment provides comparable access through an early, persistent shortcut. Jason separately reported a physical iPhone and VoiceOver pass on the reviewed preview. [Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [W3C technique G186](https://www.w3.org/WAI/WCAG22/Techniques/general/G186)
- Chrome and WebKit verified the second Tab stop, Enter focusing the footer button, and Enter or Space pausing and resuming on all six launch pages and the custom 404 at 390 and 1440 CSS px. A touch activation midway through Magnolia reached the footer directly. Browser Back returned to the previous reading position in both engines. The saved preference carried to Reading and through a reload. The device preference still takes priority.
- The button and shortcut each have a **44 CSS px** target and a **2 px** focus outline. The shortcut text measured **9.35:1** against its background. The footer text measured at least **9.37:1** in sampled mobile views of Home, About, and Magnolia. Magnolia still fit the 390 CSS px enlarged-text test. Chrome axe reported zero detected A/AA violations in 14 desktop and mobile scans covering these routes.
- Astro diagnostics, both builds, and both search-blocking checks passed. The rendered article text and standard reading layout match the earlier preview across the sampled widths.
- The review covers WCAG 2.2 **1.4.3** text contrast, **1.4.4** text resize, **1.4.10** reflow, **1.4.12** text spacing, **2.1.1** keyboard access, **2.2.2** pausing motion, **2.4.7** visible focus, **2.4.11** unobscured focus, **2.5.8** target size, and **4.1.2** accessible names and states as they apply to these changes. The targeted browser tests cover only these flows. The entire site still needs the remaining release checks. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

#### Physical iPhone and VoiceOver checklist

**Owner result.** Jason visually approved the footer control and reported that all five physical iPhone accessibility checks, including VoiceOver, passed on the preview at `4caa29a`. Codex independently verified browser behavior in Chrome and WebKit. The physical device and spoken VoiceOver results are Jason’s observations.

**Final candidate result.** On December 17, 2026, Jason reported that all five final physical iPhone checks passed on the [release candidate](https://b6ec64c5.personal-website-alg.pages.dev/). The device results are owner-reported. The independent browser and lab results are documented separately in [PR #19](https://github.com/JLyve/personal-website/pull/19).

Use Safari on a physical iPhone for this checklist.

1. **Layout.** Open the Magnolia article from Notes. Increase the size to **200%** using Safari’s Page Menu. Check that every word of the headline stays visible and the Menu still works. Rotate once and check again. [Safari Page Zoom](https://support.apple.com/guide/iphone/customize-your-safari-settings-iphb3100d149/ios)
2. **Motion.** Open Magnolia and tap **Motion controls** below the header. Safari should jump directly to **Pause motion** in the footer. Tap it, use Safari Back to check that your reading position returns, then open Reading and check that its stars stay still. Use the shortcut again and reload. The footer should still offer **Resume motion**. Tap it, then check that motion returns.
3. **Device preference.** Turn on **Reduce Motion** in **Settings › Accessibility › Motion**. Tap **Motion controls** and check that the footer says **Motion off** and the decoration stays still. Restore your original setting after checking. [Apple Reduce Motion](https://support.apple.com/en-us/111781)
4. **VoiceOver.** Turn it on in **Settings › Accessibility › VoiceOver**. On Magnolia, swipe right through the page controls to **Motion controls** and double-tap. Focus should move to **Pause motion** in the footer. Activate it, then swipe away and back to check that it reads **Resume motion**. On Reading, check the essay link says **Read the essay: You Can Always Come Home** and opens the essay. Restore your original VoiceOver setting and page size. [Apple VoiceOver setup and practice](https://support.apple.com/guide/iphone/turn-on-and-practice-voiceover-iph3e2e415f/ios)
5. **Loading and touch.** Open Home in a fresh tab and watch for visible jumps as the page loads. Open and close Menu, follow a collection link, and check that taps respond as expected.

Record the iPhone model, iOS version, and a pass or issue for each step. For any issue, include the page, what you saw or heard, and the step where it occurred.

### Recommended pre-launch improvements

- **Integrate the approved Astro upgrade.** Astro **7.5.1** clears both advisories reported directly against Astro. Jason approved incorporating PR #20 into the launch-readiness branch and accepted the residual risk with the controls below. Production release and indexing require separate approvals. [Astro upgrade PR #20](https://github.com/JLyve/personal-website/pull/20) · [Astro release](https://github.com/withastro/astro/releases/tag/astro%407.5.1)
- **Review the header and regression checks in draft PR #19.** The static build now emits explicit MIME-sniffing and referrer policies, denies camera, geolocation and microphone access, and restricts embedded objects, form submissions, and document-base changes. The search rule is still emitted while the launch switch is off. The site uses Google Fonts and local assets. The review adds no reporting service or third-party script. HSTS and decisions about external framing or a broader content policy belong with the final domain and hosting checks. [Cloudflare Pages response headers](https://developers.cloudflare.com/pages/configuration/headers/)
- **Use automated release checks and dependency monitoring.** GitHub Actions installs the lockfile and checks Astro, both build modes, search visibility, and the output of `npm run check:release`. This covers the route set, Projects redirects, custom 404, metadata, structured data, share-card files, internal links, article order, and the footer shortcut. The ordinary build uses **release** mode for both approved articles. GitHub's dependency graph and Dependabot alerts are on. The Dependabot configuration schedules monthly npm and GitHub Actions version updates on the default branch. [GitHub Actions](https://github.com/JLyve/personal-website/actions) · [Repository security settings](https://github.com/JLyve/personal-website/settings/security_analysis)
- **Provide a mobile navigation fallback.** With JavaScript disabled, the menu stayed hidden and the homepage identity was the only visible navigation link. Consider progressive enhancement so a failed script leaves the top-level routes reachable.

### Optional post-launch improvements

- Monitor crawl errors, broken links, and real-user Core Web Vitals once the domain has sufficient traffic. [Google Core Web Vitals report](https://support.google.com/webmasters/answer/9205520)
- Remove or isolate legacy theme assets and preview-only paths in a separate cleanup. Astro emits a roughly **495 KiB** minified Three.js chunk. No launch page requested it in the audited loads, and the separate legacy cursor script still registers handlers on the editorial pages. Keep the MIT license and attribution.
- Consider additional article-image crops only when relevant and approved. The social images already serve their approved purpose. [Google Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article)

### Magnolia reporting verification and disclosure

Jason approved the revised Magnolia wording and confirmed authorization to disclose the company's approved aggregate search figures publicly. The approved comparison uses Google Search Console country-level reports for January 1 through July 31 in 2025 and 2026, limited to United States web searches and excluding obituary pages. Codex verified the arithmetic against the approved totals. The increase in clicks rounds to **278 percent**, the increase in impressions rounds to **502 percent**, and the later click total is about **3.78 times** the earlier total.

The revision uses the page-level reports to support the observation that people found Magnolia through its articles. It uses the aggregate comparison to describe search visibility and keeps the limit on what that comparison can establish about causation. The underlying reports remain in private storage. The draft records the approved reporting scope, totals and wording. Publication and merge still require owner approval.

### Final release candidate and domain checks

- **Domain and hosting.** Jason confirmed the Cloudflare Pages **Production** and **Preview** environments use `SITE_URL=https://jasonlyvers.com` and `NODE_VERSION=22`. Independent HTTPS requests to the apex passed. HTTPS requests to `www.jasonlyvers.com` and `personal-website-alg.pages.dev` returned a single 301 to the apex with the same path, encoded query value, and repeated query parameters. The HTTP apex redirected to HTTPS. The readiness branch alias and its deployment-specific preview remained reachable with indexing blocked. [Project Guide](PROJECT_GUIDE.md#custom-domain-and-redirects)
- **Candidate content and metadata.** The ordinary release build serves all six routes with Reading navigation and the approved homepage order. The six canonicals, Open Graph URLs, and structured-data page identifiers use the apex. The ordinary build uses apex URLs for all six approved social images. Cloudflare preview builds use their own image host so reviewers can open the files before production release. Existing schema types and semantic HTML carry forward. Markdown for Agents is optional for future work.
- **Production verification.** Before release, the older deployment used Pages canonicals and returned the homepage on some missing routes. Verify the exact released revision, apex canonicals, true 404s, all six routes, production Node version, and the continued search lock after deployment. [PR #19 release record](https://github.com/JLyve/personal-website/pull/19)

### Email spoofing protection

Jason confirmed on December 17, 2026 that Gmail remains his only email service. The site continues to use his Gmail address, and `jasonlyvers.com` neither sends nor receives mail. On the same day, both authoritative Cloudflare name servers and the public resolvers at `1.1.1.1` and `8.8.8.8` returned all three configured records:

| Type | Name | Value |
| --- | --- | --- |
| MX | `@` | Priority `0`, target `.` to declare that the domain receives no mail. |
| TXT | `@` | `v=spf1 -all` to authorize no senders. |
| TXT | `_dmarc` | `v=DMARC1; p=reject; sp=reject` to request rejection for messages that fail authentication from the domain and its subdomains. |

If Jason later approves email at the domain, use the mail provider's MX, SPF, and DKIM settings, and test legitimate sending before enforcing DMARC. [Cloudflare email authentication records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/email-records/) · [Null MX standard](https://www.rfc-editor.org/rfc/rfc7505) · [DMARC standard](https://www.rfc-editor.org/rfc/rfc9989)

### Decisions requiring owner approval

Search indexing was reserved for a separate owner decision after production verification. On December 17, Jason approved the merge and public deployment of the six-page release with indexing off, and confirmed Gmail-only use.

The name, creative baseline, homepage order, metadata, share cards, and both article texts are settled.

### Checks already satisfied

| Area | Verified at the audited revision |
| --- | --- |
| **Build and content** | A fresh `npm ci`, Astro diagnostics (**0 errors, warnings or hints**), normal, combined, and alternate-canonical builds, and all three pre-launch search checks passed. Both rendered article bodies match the preceding reviewed preview byte for byte. The combined output excludes the unrelated fixtures and comparison routes. Home features the Reading essay first and Magnolia second. |
| **Routes and search blocking** | All six preview routes returned **200**. Both Projects URLs returned a single **301** to `/blog/`. Missing root, Notes and Reading pages, and probed fixture URLs returned **404**. Unslashed top-level index paths returned **308** to their slash form. Probed internal links resolved. The six pages had `noindex` in both HTML and HTTP headers. `robots.txt` disallowed crawling and both sitemap probes returned **404**. The lock applies to search discovery and the URLs are directly reachable. [Google’s noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| **Metadata, cards and schema** | The six rendered titles, descriptions, share metadata and canonicals match the approved implementation. All six share images returned **200**, PNG, at **1200 × 630**. Both articles use Jason's name and the same canonical About person ID. About's `sameAs` exactly matches both visible LinkedIn links. The Reading essay's book node credits Paulo Coelho. Both articles omit publication and modification dates. The Schema.org Markup Validator reported **0 errors and 0 warnings on all six** rendered snippets. |
| **Accessibility and responsive layout** | Chrome and WebKit layout checks at **320, 360, 390, 430, 768, and 1440 CSS px** and the 320 px text-spacing stress check found no tested horizontal overflow. Axe found **0 detected A/AA violations in 14 scans** across the six pages and 404 at 390 and 1440 px. One H1 per page. Forward and reverse keyboard focus checks found no fully obscured content links at 320, 390, or 1440 px. Mobile Menu opens by keyboard and touch, Escape returns focus to Menu, and the Reading link reaches the essay. At 390 px the Menu and visible navigation targets were at least 44 CSS px tall. Reduced motion stopped the observed loops. |
| **Performance** | Cold Lighthouse mobile LCP, the main content load metric, was **1.66–2.03 s** across the six initial route runs. Non-Home mobile layout shift was **0.000–0.003**, including the Reading repeat. Desktop Home and essay layout shift measured **0.030** and **0.003**. Home total blocking time was **0 ms** in two Lighthouse runs, with one **1,171 ms** outlier. In four throttled direct Chrome runs, Home's Menu interaction measured **64–88 ms** at 390–412 px. This is targeted lab interaction evidence rather than real-user INP. |
| **Operational safeguards** | Gitleaks reported no matches in the checked-out tree or the history of the fetched refs, including merge diffs. It scanned 184 commits. No exposed credential was identified by the scanner. The static build and browser resource checks showed no external script dependency. |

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

### Security follow-up

- **Runtime compatibility.** The Cloudflare retry at `7f75aac` successfully built and deployed the same files after the original attempt stalled during deployment. The Cloudflare Pages v3 preview uses `NODE_VERSION=22`. Its build log confirms Node **22.23.4** and npm **10.9.9**. Both local build modes pass on **22.23.4** and the repository's `.node-version` pin of **24.24.0**. Confirm production's actual Node version in the authorized release build log. [PR #20 preview](https://0284ec6e.personal-website-alg.pages.dev/) · [Cloudflare build log](https://dash.cloudflare.com/0d3522c50ee59eba3607e9dbb1de944e/pages/view/personal-website/0284ec6e-94b0-469b-b8ac-257cb203e990) · [GitHub Actions check for #20](https://github.com/JLyve/personal-website/actions/runs/49585851832/job/152689466890)
- **Test coverage.** The normal and combined fixtures passed the new release check. Deliberately introducing a broken local link and an unexpected generated route in a disposable build failed the relevant checks. The existing search check continues to cover the crawler metadata, response header, robots policy, and sitemap behavior.
- **External resources.** Chrome and WebKit requested Google Fonts styles and fonts. The remaining site requests were same-origin. A broader test-only content policy allowed those fonts and the existing inline styles and scripts. All six routes and the 404 kept their sampled layouts, and the footer motion control and page navigation worked. The draft deploys the narrower policy without a report collector.
- **Hosted verification.** The [combined Cloudflare preview](https://256176bd.personal-website-alg.pages.dev/) returned all six pages. The ordinary [upgrade preview](https://0284ec6e.personal-website-alg.pages.dev/) served all four index pages and returned the custom 404 for both held articles. On both previews the four security headers, HTML and HTTP `noindex`, both direct Projects 301s, custom 404, and absent sitemaps passed.
- **Owner-accepted risk and safeguards.** Jason accepted the three moderate advisories in `css-what` for the current static site. A malicious SVG in a build could interrupt it or change the generated styles. Build only from reviewed repository SVGs and source markup. The current workflow uses local, reviewed inputs and produces static pages. Reassess the risk before adding external SVG ingestion, visitor uploads, or request-time SVG processing. [Parser advisory](https://github.com/advisories/GHSA-2xp8-p559-r942) · [Serializer advisory](https://github.com/advisories/GHSA-9j36-46c5-8qff) · [Selector output advisory](https://github.com/advisories/GHSA-4x64-245j-54h4)

### December 30, 2026 dependency review

Jason explicitly accepted the six additional `domutils` advisories **temporarily** for the current static build under the existing safeguards. This decision adds to the three previously accepted `css-what` advisories. It covers only the findings listed here and grants no publication approval. Keep all alerts open. No alerts were dismissed or suppressed, and [PR #26](https://github.com/JLyve/personal-website/pull/26) changes no dependencies.

| Severity in npm audit | Advisory | Potential effect on the build |
| --- | --- | --- |
| High | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) | Excessive CPU use in `removeSubsets` |
| High | [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) | Excessive memory use in feed parsing |
| Moderate | [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w) | Slow element searches |
| Moderate | [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762) | Stack exhaustion during text extraction |
| Moderate | [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj) | Stack exhaustion during element lookup |
| Moderate | [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) | Slow node comparisons |

**Safeguards.** Continue building static pages from reviewed repository markup and SVGs only. No untrusted uploads, external SVG ingestion or request-time processing. Reassess before changing those inputs or the build model, or if new evidence changes exposure. The audit identifies installed code. It does not establish that every affected function runs during this build.

**Dependabot reconciliation remains open.** The December 30 npm audit identified nine distinct advisories across `domutils` and `css-what`. Its summary counts six affected packages including parent dependencies (two high, four moderate). GitHub's default-branch notice reported five vulnerabilities (one high, four moderate). The [Dependabot alerts](https://github.com/JLyve/personal-website/security/dependabot) API returned HTTP 403 for this integration. The individual records could not be matched. Compare open GHSA IDs, affected versions and manifest paths against the same revision in an authorized view before drawing conclusions about the difference. Do not infer dismissal or resolution from the counts.

**Monitoring and remediation.** The lockfile resolves Astro 7.5.1 → SVGO 4.1.0 → css-select 6.0.0 → domutils 3.2.2. The six findings affect versions through 4.0.2. The patched 4.1.x line is outside css-select 6's `^3.2.2` range. SVGO and css-select also require `css-what ^7.0.0`, excluding the fixed 8.1.0. As of December 30, SVGO 4.1.0 still requires `css-select ^6.0.0`. A newer css-select major alone does not resolve this chain.

Keep Dependabot enabled and monitor supported upstream releases. Recheck at release and when a compatible fix becomes available. Avoid forced major overrides. Prepare a focused dependency PR when the supported ranges allow a fix. Repeat npm audit, ordinary and combined builds, release checks, SVG review and Cloudflare search checks. Verify resolution against the default branch before recording any finding as fixed.

### Verification limits

- Codex didn’t independently observe Jason’s physical iPhone or VoiceOver session. Real-user Core Web Vitals for the intended domain, registrar access, and the final production build and indexing checks remain open. The Magnolia verification here uses the owner-approved totals and reporting scope. The underlying exports remain private.
- LinkedIn blocked the automated request. The visible and structured URLs match the owner-provided address. The publisher's product page confirmed title and author through retrieved search evidence. A live request from the audit shell timed out. The three Magnolia destinations and theme attribution returned HTTP 200.
- Automated contrast tests were inconclusive on some gradient-backed Home text. Targeted color checks and the prior Reading and About checks are evidence toward the manual visual review.

### Prioritized post-launch plan

1. Confirm Google and Bing sitemap processing; distinguish discovered URLs from indexed pages. Investigate persistent errors before changing the sitemap or resubmitting.
2. Keep the accepted build-time advisories under monitoring and track real-user performance when enough data is available.
3. Preserve the production-only search guards, approved publication workflow, and automated sitemap/release checks as the site grows. Use the existing analytics and search reports; avoid measuring raw request counts as readership.

## Mandatory launch gates

- [x] Permanent site name, launch creative review, and editorial approval of both article texts.
- [x] Revised Magnolia reporting verified from the approved totals and scope, with disclosure authorization confirmed by Jason.
- [x] Six combined preview routes, redirects, 404s, and search lock.
- [x] Approved metadata, share cards, and rendered structured data in locked-preview comparisons.
- [x] Footer motion control visually approved and all five iPhone accessibility checks passed, including VoiceOver, as reported by Jason.
- [x] Targeted accessibility and mobile browser checks passed independently on the reviewed preview.
- [x] Reconcile the conflicting Home layout-shift results in the lab.
- [x] Record Jason's pass on all five final physical iPhone checks and independently verify the final release build.
- [x] Complete pre-release dependency, hosting, external-resource and credential reviews. Keep the three accepted build-time advisories under monitoring.
- [x] Confirm apex HTTPS, the host redirects, preview access, and the apex canonicals in the locked release build.
- [x] Confirm Magnolia's publication date and verify the ordinary six-page release build and fixture exclusions.
- [x] Obtain explicit approval to merge and publish with indexing off.
- [x] Confirm Gmail-only use and verify the configured no-mail DNS records.
- [x] Verified the deployed revision and production checklist in the [PR #19 release record](https://github.com/JLyve/personal-website/pull/19).
- [x] Obtain separate indexing approval for the six apex pages.
- [x] Review the dedicated change, confirm the Production-only marker and verify live search policy, deployment aliases and sitemap ([PR #22 production verification](https://github.com/JLyve/personal-website/pull/22)). Google and Bing submission was separately authorized and completed December 22; follow-up processing remains pending.

Retain the audit sections above as historical evidence of the locked launch candidate. Use the current post-launch plan and existing Project Guide for ongoing maintenance.
