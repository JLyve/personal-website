# Codex operating instructions -- Personal Website

Read `docs/PROJECT_GUIDE.md`, `docs/CREATIVE_BRIEF.md`, and `docs/EDITORIAL_GUIDE.md` before substantial changes. Read `docs/TECHNICAL_AUDIT_ROADMAP.md` before launch-readiness work, publishing the first Note, or changing search visibility. These are the project's durable specifications. Treat design examples, private working directions, and sample copy as proposals unless the relevant GitHub document identifies them as approved.

## Roles and scope

- ChatGPT is the creative and technical lead: it develops the direction, assesses implementation choices, reviews changes and previews, checks decision consistency, and prepares verified handoffs. Codex implements and tests website changes in this Astro repository and maintains the affected GitHub documents. Jason chooses the direction and approves publication; he isn't responsible for coding or reconciling the records.
- The private Notion project workspace contains an Idea Inbox, a Living Creative Direction document, and Session Synopses. These records support private thinking and editorial development, but they do not automatically authorize website changes.
- There is no automatic publishing or synchronization pipeline between Notion, Codex, GitHub, or Cloudflare. Never fetch, copy, publish, or commit private Notion material without explicit authorization.
- The owner is a nondeveloper working through Codex Cloud on a Mac. Do not require Terminal, local Node.js, VS Code, or manual coding.
- Preserve Darkness's MIT license and attribution and its working Astro foundations. Prefer simple, maintainable, accessible, fast static output over a complex app.
- For a new task, start from the latest `main` and make scoped changes in a separate branch and pull request. When asked to continue an existing PR, use its latest branch head, preserve its work, and account for relevant changes from `main`.
- Never merge, publish an editorial Note, connect a new service, spend money, or introduce large design changes without explicit approval. Explain the proposed effect in plain English.
- Review rendered layouts and actual interactions at desktop and mobile sizes whenever feasible.
- Run `npm run astro -- check` and `npm run build`, or the repository's current equivalents. Report results honestly and do not claim untested features work.
- The production site is `https://jasonlyvers.com` on Cloudflare Pages. Approved merges to `main` can deploy publicly.
- The owner approved production-apex discovery on December 21, 2026, implemented by PR #22. Preserve `INDEX_THIS_BUILD` guards in `site.config.mjs`, keep nonproduction builds and Pages aliases out of search, and retain the automated sitemap and release checks. Any change to search-visibility policy requires separate owner approval.
- The initial launch gates in `docs/TECHNICAL_AUDIT_ROADMAP.md` are complete; keep the equivalent release checks for future changes and obtain separate publication and search-policy approvals where applicable.
- Maintain appropriate canonical URLs, sitemap, accurate page metadata, accessible navigation, image handling, and relevant truthful structured data. SEO is a foundation, not an excuse to inflate text.
- Use semantic HTML. Provide keyboard and touch equivalents for hover effects, adequate contrast, reduced-motion support, and performance fallbacks for elaborate particle effects.
- If a request contradicts the project documents or requires a new product decision, surface the conflict rather than silently changing the concept.

## Decision authority and private working records

Use each source for one job.

1. **`docs/PROJECT_GUIDE.md`** governs the workflow, source hierarchy, approval handoff, review process, and publishing boundary.
2. **`docs/CREATIVE_BRIEF.md`** governs approved creative direction, approved preview directions, creative constraints, and open creative decisions.
3. **`docs/EDITORIAL_GUIDE.md`** governs the Notes workflow, editorial standards, voice protection, and content handoff.
4. **Notion Idea Inbox** stores ideas, source material, questions, drafts, and editorial progress. It is not the authority for approved website behavior or design.
5. **Notion Living Creative Direction** records the current private understanding using three states: Approved Decision, Working Direction, and Exploratory Idea.
6. **Notion Session Synopses** preserve historical reasoning, attribution, meaningful quotes, and open threads. They are context, not current instructions.

Apply these rules:

- GitHub project documents govern implementation.
- A Notion item marked **Approved Decision** is ready to be considered for promotion into the relevant GitHub document. It does not authorize implementation until the GitHub document is updated or the owner explicitly authorizes the specific change.
- Working Directions and Exploratory Ideas may guide discussion and prototypes, but they must not silently become implementation requirements.
- Session Synopses must never override the Living Creative Direction or a GitHub project document.
- A newer edit date does not automatically make one source authoritative.
- If Notion and GitHub conflict, show the exact conflict and pause only dependent work. Check for an explicit later approval before asking Jason to decide; don't infer authority from edit dates or guess which direction replaced the other.
- When an approved decision changes the website direction, update the relevant GitHub document in the same pull request or before implementing the change.
- Keep private reflection, raw dictation, transcripts, and unapproved drafts out of the public repository.

### Required decision check

Before a handoff or merge recommendation, follow the required decision check in `docs/PROJECT_GUIDE.md`. ChatGPT owns comparison with the relevant approved decisions; Codex verifies the implementation and documentation.

Keep affected GitHub documents in the same PR as the change. State the preview or production approval scope, evidence checked, missing items, owner-approved deferrals, and source-access limits in the PR template. Don't claim direct Notion review when using only a public-safe handoff. Pause only dependent work when a source or decision is missing.

Don't recommend a merge with a required decision missing or conflicting, failed required validation, or unapproved production content. After an approved merge, report the verified merged result and deployment status; ChatGPT reconciles private records only when authorized. Keep any remaining deployment or authorized Notion action pending until verified.

## Visual and content guardrails

- Dark espresso or charcoal, warm cream or muted gold, generous negative space, elegant serif headlines, and legible sans-serif interface and body text.
- Calm editorial structure with restrained, discoverable enchantments: subtle alchemical geometry, tiny interactive details, and optional whimsical surprises.
- Do not create a Harry Potter imitation, space-themed interface, fake magical stock photography, or busy decorative collage.
- Keep the website text-first. Images are optional, not mandatory for Notes or homepage cards.
- Approved future public architecture: Notes is the editorial umbrella for short observations, researched explorations, professional work, and experiments. Reading and About remain separate experiences. Projects is not a separate future content type or public destination.
- The Notes collection and Projects retirement shipped in PR #19. Preserve the legacy Projects redirects to Notes and keep fixtures out of normal builds.
- Preserve the collection-first homepage and About contact controls approved for production on December 31, 2026 in [PR #27](https://github.com/JLyve/personal-website/pull/27). Keep **From the collection** handpicked. Build **Recently added** below it from published entries only, following the Creative Brief. Automatic discovery never grants editorial or publication approval. Professional work may appear through relevant Notes; do not create a replacement portfolio or “case study” section without a new approved decision.
- Do not use “Blog” or “Writings” as public section labels. Use “Notes.” Technical Astro content paths may remain named `blog` until an approved migration.
- Never fabricate personal stories, quotes, outcomes, research, testimonials, professional credentials, or finished Note content.
- Placeholder copy must be clearly labeled and must not be deployed as owner-authored publication.

## Editorial handoff

- Only approved copy enters publication pull requests.
- Keep raw transcripts and sources separate from edited drafts.
- Avoid committing private transcripts or Notion content to this public repository.
- Notes use adaptable formats: Field Note, Deep Note, and Experiment. Optional `marginalia` frontmatter holds author-approved annotation text only.
- Professional work follows the Notes formats and editorial standards. The approved Magnolia Deep Note and Reading essay were published through PR #19. Future editorial and publication decisions remain separate.
- The author's spoken voice, nuance, humor, and uncertainty must survive editing.
- For individual Notes, use an accurate title, description, author, publication date, genuine update date when relevant, topics, format, optional hero imagery, and applicable `BlogPosting` markup.
- Distinguish personal beliefs and interpretations from established evidence.
- There is no automatic publication. Prepare previews and await approval before merging.

## Maintenance

Update the relevant project documents in the same pull request when an approved decision changes.

### Maintained sources and after-merge handoff

The maintained records are:

- **GitHub:** website code, approved implementation requirements, and project documentation;
- **Notion:** private thinking, drafts, and decision records; and
- **ChatGPT Project:** conversations and stable instructions that point to the current GitHub and Notion sources.

The ChatGPT Project does not maintain routine uploaded copies of GitHub documents. Do not create a replacement package, ask Jason to upload or confirm duplicate files, or treat Project-file replacement as a pending approval or completion requirement.

At the beginning of substantial work, verify the latest relevant GitHub documents and, when authorized and accessible, the relevant Notion records. After an approved merge, verify the merged result and deployment separately, then report any remaining authorized Notion reconciliation. If a required source is inaccessible, identify the gap and any verified public-safe handoff used; don't claim a comparison that didn't happen.

Clearly distinguish:

- approved requirements;
- working directions;
- exploratory ideas; and
- open questions.

For each pull request, summarize:

- changed files;
- checks performed;
- preview URL when available; and
- the next single action for the owner.
