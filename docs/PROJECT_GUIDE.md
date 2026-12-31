# Personal Website Project Guide

This repository is the starting point for a personal website built from the free **Darkness** Astro theme by [kpab](https://github.com/kpab/astro-darkness). The Astro foundations remain in place while the public-facing design is adapted to **Not Entirely Unrelated**. The Curiosity Engine was the earlier working direction. The original demo articles, projects, and biography have been removed from generated pages rather than presented as owner content.

The theme's MIT license and original attribution are preserved in [`LICENSE`](../LICENSE) and the main [`README.md`](../README.md).

## What technology the site uses

- **Astro 7.5.1** builds the pages into a fast, static website. Jason approved the upgrade in [PR #20](https://github.com/JLyve/personal-website/pull/20) for the readiness branch.
- **TypeScript** helps catch technical mistakes before publishing.
- **Three.js** remains available for the preserved Darkness particle background, while the new editorial pages use lighter CSS-only atmosphere.
- **Markdown and MDX** make it possible to write Notes as simple text files.
- **Node.js 22.23.4 or newer** and **npm** run the build tools in Codex Cloud. The repository's `.node-version` pins Node **24.24.0 LTS**.

The exact dependency versions are recorded in `package-lock.json`. Codex uses that file so the cloud environment installs the same tested versions each time.

## Who owns the work

- **ChatGPT is the creative and technical lead.** It develops the direction with Jason, assesses software and workflow choices, reviews code and rendered previews, compares approved decisions with GitHub, and prepares the implementation and reconciliation handoffs. It reports what it could actually inspect.
- **Codex is the implementation engineer.** It makes approved code and documentation changes together, checks the result, maintains the PR and preview, and reports the verified merged result after approval.
- **Jason is the owner.** He makes meaningful creative and publishing decisions. He isn't expected to code, select repository paths, reconstruct prior decisions, or synchronize duplicate document copies.

Keep the current tools and existing documents. This is a verified handoff process, not an automatic synchronization service or a new database.

## How project knowledge is organized

Each source has one job. Keeping those jobs separate prevents private exploration from silently becoming a public website requirement.

### GitHub project documents

**`docs/PROJECT_GUIDE.md`**

This file governs:

- the project workflow;
- source authority;
- the approval handoff;
- technical review;
- pull requests;
- deployment; and
- publishing boundaries.

**`docs/CREATIVE_BRIEF.md`**

This file governs:

- approved creative direction;
- approved preview directions;
- visual and experience constraints;
- positioning;
- information architecture;
- visitor jobs; and
- open creative decisions.

Ideas in this file that are labeled proposed, provisional, exploratory, or open are not final requirements.

**`docs/EDITORIAL_GUIDE.md`**

This file governs:

- the Notes workflow;
- voice protection;
- editorial standards;
- private idea capture;
- content approval;
- editorial handoff; and
- publication checks.

**`AGENTS.md`**

This file gives Codex the operating instructions it must follow when working inside the repository.

### Private Notion records

**Idea Inbox**

Stores ideas, source material, questions, drafts, and editorial progress. It is the private source of truth for idea capture and draft status.

**Living Creative Direction**

Stores the current private understanding of the website. It separates Approved Decisions, Working Directions, and Exploratory Ideas.

**Session Synopses**

Store selective historical records of important conversations. They preserve the arc, attribution, decisions, quotes, and unresolved questions behind the current direction.

A synopsis explains how the thinking developed. It does not define the current decision.

## Decision authority and conflict rule

GitHub project documents govern website implementation.

Private Notion records support discussion and preserve context, but they do not automatically authorize code, public copy, publishing, or design changes.

Use this decision flow:

1. Explore ideas in conversation.
2. Save ideas or drafts in the Idea Inbox when Jason requests it.
3. Update the Living Creative Direction when the current private understanding changes.
4. Create a Session Synopsis only when the reasoning or conversation history is worth preserving.
5. When Jason approves a direction, mark it appropriately in the Living Creative Direction.
6. Update the relevant GitHub project document before implementation, or receive explicit authorization from Jason for the specific change.
7. Codex implements the approved change on a review branch.
8. Jason reviews the pull request and Cloudflare preview.
9. The change reaches production only after Jason approves and merges the pull request.

Apply these rules:

- A Working Direction may guide exploration but not implementation.
- An Exploratory Idea may guide discussion or a clearly labeled prototype but not implementation.
- An Approved Decision in Notion is eligible for promotion into the relevant GitHub project document. It is not an automatic instruction to Codex.
- A Session Synopsis never overrides the Living Creative Direction or a GitHub document.
- A newer edit date does not automatically make a source authoritative.
- If Notion and GitHub conflict, show the exact mismatch and check for an explicit later approval. If a decision is still unresolved, ask Jason one focused question and pause only dependent work. Don't infer authority from edit dates.
- Update the relevant GitHub document when an approved decision changes. Do not create a second competing specification.
- Keep private reflection, raw dictation, transcripts, and unapproved drafts out of the public repository.
- There is no automatic synchronization among ChatGPT, Notion, Codex, GitHub, and Cloudflare.

### Required decision check

ChatGPT owns the decision comparison before each implementation handoff and again before recommending a merge. Codex verifies the code, documentation, and checks. Jason shouldn't have to reconstruct decisions or locate technical files.

1. Read the latest relevant GitHub documents and PR changes. Compare them with the approved conversation and the relevant private Notion decisions when access and Jason's authorization permit it. Stay within the current task's scope.
2. Confirm what Jason authorized: preview or production. Working Directions, Exploratory Ideas, provisional names, and provisional copy don't become production requirements automatically.
3. For each relevant approved decision, identify its GitHub document and implementation evidence. Put approved public-safe requirements into the existing document and the same PR as the code change. An updated document alone doesn't prove the code follows it.
4. List missing items, material conflicts, and owner-approved deferrals in the existing handoff and PR. If a source isn't accessible, identify the verified public-safe handoff used and the access limit; don't claim a direct Notion comparison. Pause only dependent work while resolving a required gap.
5. Don't recommend merging until required decisions, documentation, implementation checks, and production-content approvals are complete. A successful build or approval of a preview isn't permission to publish.
6. After a verified merge, check the merged result and deployment separately. ChatGPT reconciles the private decision record when authorized; Codex reports the verified merge and deployment status plus any remaining authorized Notion action.

Keep private reflection, transcripts, drafts, and private Notion links out of public files and PRs. Transfer only the specific public-safe material Jason has authorized. Don't create another tracker, duplicate specification, background task, or synchronization service.

### Private decision record

Use the existing Living Creative Direction page. For each approved decision, keep one compact entry with its preview or production approval scope, GitHub document and PR link, and progress: **Awaiting implementation**, **In a PR**, or **Merged**. Note any remaining documentation, implementation, deployment, or authorized Notion-reconciliation action.

These labels describe progress, not approval. A PR isn't merged merely because it was opened, and merging a document doesn't make its provisional design or copy final. Keep Working Directions and Exploratory Ideas in their existing sections.

## Reading order for future work

Before substantial website work:

1. Read this Project Guide for process and source authority.
2. Read the Creative Brief for approved creative direction and open decisions.
3. Read the Editorial Guide when the task involves Notes, voice, ideas, drafts, or publication.
4. Read the [Technical Audit and Launch-Readiness Roadmap](TECHNICAL_AUDIT_ROADMAP.md) before launch-readiness work, publishing the first Note, or changing search visibility.
5. Consult the Living Creative Direction when the task involves evolving identity, atmosphere, naming, homepage messaging, or another unresolved creative direction.
6. Consult Session Synopses only when the reasoning, attribution, or history behind a decision matters.

Do not load every synopsis by default. Use the smallest amount of history needed for the current task.

Before implementing a Notion direction, confirm that it has been promoted into the relevant GitHub document or that Jason has explicitly authorized that specific implementation.

## Approved Notes architecture and implementation status

The owner approved the following public-safe direction on November 17, 2026. This documentation records the target architecture; it does not claim that the website has already been migrated.

- Retire Projects as a separate content type and public destination.
- Use Notes as the editorial umbrella for short observations, researched explorations, professional work, and experiments.
- Keep the flexible **Field Note**, **Deep Note**, and **Experiment** formats defined in the Editorial Guide.
- Present professional work through relevant Notes, not through a separate portfolio or “case study” section.
- Keep Reading and About as separate experiences.
- Jason approved the [hybrid homepage and About contact controls](CREATIVE_BRIEF.md#homepage-and-contact-maintenance) for production on December 31, 2026 in [PR #27](https://github.com/JLyve/personal-website/pull/27). After an approved publication, verify the next build updates Recently added while preserving From the collection. No homepage edit is needed for discovery.
- Keep all previews search-blocked.

### Notes collection implementation preview (approved November 30, 2026)

Jason authorized a separate review pull request for the Notes collection design and Projects retirement documented in [PR #14](https://github.com/JLyve/personal-website/pull/14). The approval covers a website implementation preview. Merge and production publication require separate approval. The collection-first homepage, the separate Reading and About experiences, and the `/blog/` URL structure remain the architectural baseline.

The preview removes Projects from navigation, content, and homepage loading. The legacy collection is empty on `main`; the two original theme demos were removed previously. The Cloudflare Pages redirects send `/projects/` and `/projects` to `/blog/` with HTTP 301. The approved Selected work paragraph and **Explore Notes** link to `/blog/` render in every build.

Neutral Notes fixtures are shown only for the Cloudflare Pages review branch `preview/notes-collection`. Normal builds and the combined readiness preview exclude them. To reproduce the branch preview locally, run `CF_PAGES=1 CF_PAGES_BRANCH=preview/notes-collection npm run build`. The review handoff covers desktop and mobile layouts, empty, sparse and populated states, accessibility and interactions, font loading, redirects, and production fixture exclusion.

The Magnolia reading design was visually accepted in separate draft [PR #15](https://github.com/JLyve/personal-website/pull/15). Merged PR #19 carries the editorially approved copy and approved metadata. Claims evidence and production authorization are tracked in the [launch roadmap](TECHNICAL_AUDIT_ROADMAP.md).

## Where the website files are stored

| Location | What it contains |
| --- | --- |
| `src/pages/` | Home, About, Notes (technical `/blog/` routes), Reading, and the custom 404 page. |
| `src/content/blog/` | Markdown for Notes, including the published Magnolia Note. |
| `src/content/reading/` | The normal Reading collection, including the approved launch essay. |
| `src/fixtures/notesReview.ts` | Neutral sample entries for the Notes collection review branch. |
| `src/components/` | Reusable pieces such as navigation, cards, the hero area, and the animated background. |
| `src/layouts/` | Shared page structures for normal pages and blog articles. |
| `src/styles/global.css` | The site's colors, typography, spacing, and shared visual rules. |
| `public/` | Static files, including the favicon, Cloudflare redirect rules, and the vendored annotation font and license. |
| `astro.config.mjs` and `site.config.mjs` | The main Astro settings, public website address, and search lock. |
| `dist/` | Generated production files. Codex creates this folder during a test build. It should not be edited by hand or saved to GitHub. |

## Reading preview and content files

The annotated Reading journal passed creative review on December 15. The combined preview serves the actual entry at `/reading/` and its complete commentary at `/reading/you-can-always-come-home/`. The fictional collection at `/reading/review/populated/` and its empty and sparse comparisons belong to the separate Reading comparison configuration. Reading navigation appears when normal-build Reading entries are eligible, and it also appears in the review builds that show the collection.

For approved content, keep one Markdown file per source in `src/content/reading/`. Use these frontmatter fields:

- `status` is `draft`, `published`, or `preview`. Put real entries in `src/content/reading/`. The ordinary build generates pages for published entries. Use `preview` for entries approved only for the designated review builds. Keep private drafts outside GitHub and fictional examples in `src/fixtures/reading/`.
- `sourceType` is `Book`, `Article`, `Essay`, `Research paper`, or `Other`. Add the source `title`, optional `sourceAuthor` for a confirmed individual author or `sourceCredit` for another attribution, and an HTTPS or HTTP `sourceUrl`.
- `readingStatus` is `exploring` or `completed`. The collection labels work in progress. `dateAdded` temporarily sorts entries newest first, then by slug for ties. It records entry to the collection or preview. A publication date requires separate editorial approval.
- `introduction` and `reflection` are concise plain text. An empty Markdown body produces a collection entry without its own URL. Add a body to create a full page. Optional `commentary.title`, `commentary.subtitle`, and `commentary.author` identify a separately titled essay. The full essay uses its supplied opening.
- Reading is text-only by default. For an approved, rights-cleared image that gives readers meaningful value, optional `image.file` points to a repository-local image beside the Markdown. Use descriptive `image.alt` for informative images and empty alt text for decorative images. Astro generates responsive WebP widths for the static Cloudflare deployment. Keep Reading fixtures and their original placeholder cover out of `public/`.

The separate fictional collection loads `src/fixtures/reading/` only when Pages sets `CF_PAGES=1` and `CF_PAGES_BRANCH=preview/reading-journal`. The review-only routes use the same guard. The ordinary and readiness builds use the real Reading collection. The Reading comparison build keeps real entries in the primary collection and uses dedicated views for examples and their sample source sheet. Keep the production marker absent from Preview.

To reproduce the branch preview in Codex Cloud, run:

```sh
CF_PAGES=1 CF_PAGES_BRANCH=preview/reading-journal npm run build
npm run check:search
npm run preview
```

### Image handling for future content

The December 16, 2026 Reading decision followed a private cover experiment. The Notion attachment transferred successfully into private storage. During the experiment, Astro copied an imported source image into ordinary build output even though the page hid it.

1. Keep originals and derivatives with unresolved usage rights in private storage outside the public repository and outside Astro's build inputs. Use an isolated local preview for experiments. The same rule applies to an image kept in a fixture, conditionally imported, or hidden in the page.
2. Confirm permission for the intended public use and repository storage before adding the image. Record the source, permission terms, and required credit. Once approved, use the existing image handling, preserve natural proportions, and optimize for the intended display. Use a text-only layout or a neutral placeholder in an authorized public preview while clearance is unresolved.
3. Check the files emitted by both the ordinary and relevant preview builds, including generated assets, as well as the HTML. Confirm that private originals and derivatives are absent. Check the approved social graphics against their source files.

## December 11 readiness preview

The `preview/december-11-readiness` branch combines [Notes and Projects retirement](https://github.com/JLyve/personal-website/pull/16), the [Magnolia copyedit](https://github.com/JLyve/personal-website/pull/15), and the [Reading entry and December 4 opening correction](https://github.com/JLyve/personal-website/pull/17). Cloudflare Pages on this exact branch shows the two real pieces and a Reading navigation link. The homepage leads with **You Can Always Come Home** labeled Reading and places **Making Difficult Information Easier to Use** labeled Deep Note directly below it. This ordering is approved for the combined preview. The combined build excludes all sample content and comparison routes. The build generates a root `404.html` so Cloudflare Pages serves a not-found page on missing URLs. The legacy Projects redirects still go directly to `/blog/`. The homepage ships compact copies of the existing Fraunces Italic and Newsreader Light heading fonts with its HTML so their loading does not move the welcome and featured section after first paint. The Latin subsets retain optical sizing. The [Fraunces license](../src/assets/homepage-fonts/fraunces-OFL.txt) and [Newsreader license](../src/assets/homepage-fonts/newsreader-OFL.txt) are included.

At the December 11 review stage, both pieces had preview status and Magnolia's publication date was withheld. The presentation, navigation, and homepage curation passed creative review on December 15. The final release candidate uses the normal collections as described below.

To reproduce the combined preview, run:

```sh
CF_PAGES=1 CF_PAGES_BRANCH=preview/december-11-readiness npm run build
npm run check:search
```

### Launch release in PR #19

Jason approved **Not Entirely Unrelated** as the permanent website name on December 14, 2026. The [Creative Brief](CREATIVE_BRIEF.md#permanent-website-name-approved-2026-12-14) records the approval and earlier naming history. The approved Home metadata, header name, and structured data use it. PR #19 adds the approved welcome paragraph below the existing headline and the approved Alchemist excerpt only to the homepage feature. Jason completed creative review of the four top-level pages and editorially approved both articles on December 15. On December 17 he approved merging PR #19 and publishing the six-page release with indexing off. The [roadmap](TECHNICAL_AUDIT_ROADMAP.md#december-15-launch-audit) records the audit and [PR #19](https://github.com/JLyve/personal-website/pull/19) carries the deployment evidence.

Normal builds use the Reading collection for the navigation link and use the approved preview order when both entries are eligible: **You Can Always Come Home** first and **Making Difficult Information Easier to Use** second. The existing combined branch remains the only Cloudflare review branch for this candidate. The two article bodies and the Reading card rule carry forward as reviewed.

Both approved entries are published in their normal collections so the ordinary build produces the six launch pages. Magnolia uses the **December 17, 2026** release date in the note, Notes index, and existing structured data. The Reading essay retains age **49**, its collection-ordering date, and the existing essay template. Run `npm run build`, `npm run check:release -- release`, and `npm run check:search` for the ordinary release build. [Mandatory launch gates](TECHNICAL_AUDIT_ROADMAP.md#mandatory-launch-gates)

### What Is Worth Cultivating? release candidate

On December 30, 2026, Jason approved the article, presentation, metadata and share card for [PR #26](https://github.com/JLyve/personal-website/pull/26). The candidate uses the regular published Note workflow, the approved card in `public/social/` and the shared `BlogPosting` template. The Note appears at `/blog/what-is-worth-cultivating/` and in Notes. The production sitemap includes it automatically when eligible. Homepage selections remain unchanged.

The intended initial publication date is **December 30, 2026**. Confirm actual timing before merge. If the release moves, change `pubDate` to the actual initial date and repeat the release, search and preview checks. Do not add an update date for initial publication. The release candidate still requires explicit merge and publication approval. Verify the live deployment separately after an approved merge.

## How Codex makes and saves changes

The owner can describe a change in ordinary language. For example:

> Replace the sample biography with my biography, but keep the current layout.

Codex locates the relevant files, makes the change in the cloud workspace, and runs the appropriate checks. Changes should normally be made on a separate Git branch so the approved website remains untouched.

A change is not part of the final website merely because it exists in the cloud workspace.

Codex saves completed work as Git commits and prepares a pull request for review. A pull request is a review page that shows what changed before it is added to the main branch.

## How changes are reviewed before publishing

The normal review process is:

1. The owner describes the desired content or design change in Codex.
2. Codex confirms the relevant approved direction and surfaces any conflicts or missing decisions.
3. Codex makes the change on a separate branch.
4. Codex runs the Astro and TypeScript checks and creates a production build.
5. Codex opens a pull request on GitHub.
6. Cloudflare Pages builds the pull request and provides a separate preview address.
7. The owner reviews the preview and pull request and may request changes in plain language.
8. ChatGPT completes the required decision check and Codex verifies the implementation and documentation. The PR identifies approved decisions, missing or deferred items, and any remaining owner decision before recommending a merge.
9. The change reaches the public website only after the owner approves and merges the pull request. Verify the production deployment separately.

Codex will not merge a pull request or publish a change without approval.

## How the maintained sources stay aligned

Use each maintained source for its defined purpose:

- **GitHub** stores the website code, approved implementation requirements, and durable project documentation.
- **Notion** stores private thinking, drafts, and decision records.
- **The ChatGPT Project** stores conversations and stable instructions that point assistants to the current GitHub and Notion sources.

Jason has retired routine uploaded Project copies of GitHub documents. Do not create after-merge replacement packages, ask him to upload or confirm duplicate files, or treat Project-file replacement as a pending approval or completion requirement.

[`docs/PROJECT_CUSTOM_INSTRUCTIONS.md`](PROJECT_CUSTOM_INSTRUCTIONS.md) is the repository reference for stable source-pointer guidance. It directs assistants to the maintained sources rather than duplicating their detailed workflow. Changes to it do not create a routine request for Jason to replace already-current Project instructions.

At the beginning of substantial work, fetch and read the latest relevant GitHub documents. Consult the relevant Notion records only when the task requires them and Jason has authorized access. If a required source is inaccessible, identify the gap and any verified public-safe handoff used; don't claim a direct comparison.

After an approved merge, Codex verifies the merged result and production deployment separately and reports any pending Notion updates. ChatGPT handles Notion reconciliation only when authorized. It updates private decision progress using accurate labels and GitHub references and follows the [Idea Inbox workflow](EDITORIAL_GUIDE.md#idea-inbox) for articles verified live on the public site.

## How GitHub and Cloudflare Pages work together

**Cloudflare Pages is the selected hosting provider.**

GitHub stores the website source and its change history. Cloudflare watches GitHub and builds the website.

Use these Cloudflare Pages build settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | Minimum `22.23.4`. Repository pin `24.24.0` LTS. |
| Production and Preview variables | `SITE_URL=https://jasonlyvers.com` and `NODE_VERSION=22` |

Jason confirmed the variables in both environments. Cloudflare Pages preview builds have passed on **22.23.4**, and the candidate has passed locally on that version. Check the actual Node version in the production build log at release. [Cloudflare Pages build image](https://developers.cloudflare.com/pages/configuration/build-image/)

The site is a static Astro build, so it does not need a Cloudflare server adapter or server-side runtime.

Jason uses Gmail exclusively. The site contact stays on Gmail. The independently verified MX and SPF records declare that the apex doesn't receive or send mail. The DMARC policy requests rejection for failed authentication at the apex and its subdomains. [DNS verification](TECHNICAL_AUDIT_ROADMAP.md#email-spoofing-protection)

The website's public address is `https://jasonlyvers.com`. It serves the site at the root. The release defaults to this address for canonical URLs and structured data. Cloudflare's `SITE_URL` setting supplies the same value. Eligible builds use the canonical address in the sitemap.

The six launch pages use the page titles, descriptions, and share cards approved from the December 9 release review packet (`68cce77`). The metadata is defined in `src/utils/pageMetadata.ts`. The 1200 × 630 PNG cards in `public/social/` use the reviewed espresso-and-gold artwork and each page’s approved share title. Cloudflare previews use their own deployment URL for share images so those files can be reviewed before release. Canonical URLs continue to use the configured site address.

The launch pages retain semantic HTML and use `WebSite` on Home, `ProfilePage` on About, `CollectionPage` on Notes and Reading, and `BlogPosting` or `Article` on the article pages. Jason Lyvers uses one person ID based on the canonical About URL. His `sameAs` matches both visible LinkedIn links on About. The Reading essay credits the source book’s author separately. Include only accurate properties supported by the visible page or approved metadata. Validate the rendered JSON-LD from the build while the search lock is on.

### Production-only search visibility

Jason approved indexing for the six live pages on `https://jasonlyvers.com` only on December 21, 2026. [PR #22](https://github.com/JLyve/personal-website/pull/22) merged at `890fc292` and the deployed production policy was verified. The switch records approval. The effective policy is `INDEX_THIS_BUILD` in `site.config.mjs`.

Whenever any guard fails, including on previews:

- every page outputs `noindex, nofollow, noarchive, nosnippet` metadata;
- Cloudflare sends the same instruction through `X-Robots-Tag`;
- `robots.txt` blocks all crawlers; and
- the production build does not publish a sitemap.

PR #19 is live. Jason selected Home, About, Notes, Reading and both published articles for future discovery. This is the initial baseline. Astro builds the sitemap from generated self-canonical pages and excludes noindex pages and redirects. New published Notes and Reading entries join automatically. The release check requires the six launch pages and computes additional article routes from published Markdown and MDX in the two normal collections. Ordinary and combined CI exclude draft and preview entries. The dedicated Reading comparison still supports preview entries.

For each newly approved article, supply unique route metadata in `src/utils/pageMetadata.ts` and a distinct approved share graphic in `public/social/`. Full Reading essays need a body and commentary for Article structured data. A collection-only Reading entry needs neither a route nor a share card. Review the actual copy, metadata and artwork before publishing. CI checks the output and asset paths but cannot verify editorial approval or artwork.

For an approved standalone page outside those collections, add the Astro page, metadata, share card and appropriate structured data, then register its route and expected schema type in the release check’s static route map. No separate sitemap list is needed.

Only a separate owner-approved indexing PR may change the switch. Before merging, verify Pages reserves `main` for production, supplies `CF_PAGES=1` and the correct `CF_PAGES_BRANCH`, and uses `SITE_URL=https://jasonlyvers.com`. The design also requires `SEARCH_ENVIRONMENT=production` scoped exclusively to Production and absent from Preview. Missing or unexpected values keep indexing locked. Never override the platform branch or reuse production output for previews.

Run `npm run build` and `npm run check:search` with the same environment. Locked builds retain the single blanket header. In an eligible build, [Cloudflare hostname rules](https://developers.cloudflare.com/pages/configuration/headers/#prevent-your-pagesdev-urls-showing-in-search-results) in `_headers` send `X-Robots-Tag: noindex` on static responses from `personal-website-alg.pages.dev` and its branch and deployment subdomains. The apex receives no blanket robots header. These rules do not change redirects or restrict access.

Before cutover, confirm the Production-only marker in the Pages dashboard and check a fresh preview remains blocked. Once a new production deployment is separately approved, test its own hash hostname on `/` and `/about/` for HTTP noindex, compare the apex responses and confirm the existing bare Pages and www redirects. An older deployment or a locked preview cannot establish that the new rules work. A production alias can serve the same indexable HTML, permissive robots file and apex-only sitemap as the apex. Its HTTP noindex rule does not restrict access. Check the approved apex responses, canonicals, robots and sitemap contents. Submit to search engines only under separate owner authorization.

If verification fails, roll back to the approved locked [PR #21 deployment](https://413280bd.personal-website-alg.pages.dev/) at `4666c75` under release authority. Restore the false switch through a reviewed revert before further production builds. Recheck blanket HTML and HTTP noindex, crawl blocking and absent sitemaps. Changing a build variable alone cannot replace deployed files.

The [Technical Audit and Launch-Readiness Roadmap](TECHNICAL_AUDIT_ROADMAP.md) records the completed initial launch gates and current post-launch checks. Verify equivalent release safeguards for future changes.

### Post-launch discovery and measurement

On December 22, 2026, the owner approved allowing legitimate search, AI search, AI agents and model-training crawlers, while preserving preview protection and existing security safeguards. Google Search Console and Bing Webmaster Tools ownership was verified independently and the canonical [sitemap index](https://jasonlyvers.com/sitemap-index.xml) submitted once to each. Engine processing and actual indexing are separate from technical eligibility and remain unconfirmed at this checkpoint. Future approved articles are included automatically; do not submit a separate sitemap per article.

Use existing Cloudflare Web Analytics for estimated audience activity, filtered to the apex hostname and excluding identified bots. Do not interpret infrastructure request totals or crawler counts as human audience. Use search-engine reports for discovery and relevant queries. Interpret small samples cautiously; preserve existing privacy and security controls and obtain separate approval for new services.

Cloudflare Pages is connected to the GitHub repository, and the first production deployment is live.

## How future changes are deployed

- A new pull request creates a Cloudflare preview deployment. It does not replace the public website.
- Updating the pull request automatically updates its preview.
- Merging an approved pull request into `main` starts a production deployment.
- Cloudflare publishes the new `dist` build when that production build succeeds.
- If a build fails, Cloudflare keeps the previous successful production version online.

GitHub's `main` branch is the approved source for the public website. Pull-request branches are safe review areas.

## Custom domain and redirects

Jason connected `jasonlyvers.com` to Cloudflare Pages and SSL is active. The primary host serves HTTPS. Cloudflare redirects `www.jasonlyvers.com` and the original production hostname `personal-website-alg.pages.dev` to the primary host with a permanent redirect. Both preserve paths and query strings. Limit the Pages hostname rule to the production hostname so branch previews and deployment-specific hosts remain reachable. [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Cloudflare Pages redirects](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/)

The production release and canonical apex were verified through PRs #19 and #22. For subsequent deployments, verify the exact deployed revision, eligible canonical pages, article schema, share graphics, redirects, and effective production-only search policy on `https://jasonlyvers.com`.

## How to request future changes

The owner does not need to write code or use Terminal.

Tell Codex:

- what page or article should change;
- the words, images, or idea to use;
- what should stay the same;
- which approved project direction applies;
- any visual references;
- whether the request is exploratory or approved for implementation; and
- whether the desired result is a mockup, reviewable preview, or finished implementation.

For visual work, ask Codex to show a browser preview before finalizing the change.

Feedback may use plain language such as:

- “Make this warmer.”
- “Reduce the motion.”
- “Show me how this looks on a phone.”
- “This feels too polished and not curious enough.”

An intuitive reaction is valid creative feedback. Codex should translate it into concrete design or content changes without inventing a new creative decision.

## Technical baseline verified on November 5, 2026

- The Curiosity Engine preview and Phase 1 security/publication safeguards were integrated through PR #9 and merged into `main`.
- The pre-launch search lock was added through PR #10 and is active in production.
- The repository retains the Darkness 1.1.0 Astro foundations, MIT license, attribution, and original animation components.
- The site is configured for a root-level Cloudflare Pages deployment.
- The production address and canonical host at this baseline were `https://personal-website-alg.pages.dev`. The current canonical address is documented under [Custom domain and redirects](#custom-domain-and-redirects).
- Search indexing is locked before launch, so every page is marked `noindex`, crawlers are blocked, and no sitemap is generated. Once the owner approves launch, the sitemap will use the same production address as the canonical links.
- Dependencies install successfully from the npm lockfile in Codex Cloud.
- Astro and TypeScript report zero errors, warnings, or hints.
- The production build generates the Home, About, Notes index, and Projects pages successfully.
- Notes, Projects, and About use clearly provisional empty states. The original Darkness sample articles, projects, and biography are not generated, and the pre-launch build does not publish a sitemap.
- The two bullets above record the implementation merged through PR #13. The November 30 implementation preview is documented in the Notes architecture section above.
- Deferred launch-readiness work is tracked in `docs/TECHNICAL_AUDIT_ROADMAP.md` and must resume when the website is roughly 80 to 90% complete.
