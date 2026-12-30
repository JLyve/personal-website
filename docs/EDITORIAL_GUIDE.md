# Notes -- Editorial Guide & Voice-First Workflow

Status: agreed voice-first workflow and approved Notes editorial umbrella. Jason granted editorial approval to both launch articles on December 15, 2026. There is no automatic synchronization or publication.

Updated 2026-12-30.

## Editorial promise

**Think freely. Question thoughtfully. Publish intentionally.**

The site publishes *Notes*, not public sections titled Blogs or Writings.

A Note may be a short observation, researched idea, professional exploration, experiment, philosophical reflection, or conversation-shaped exploration. Notes are the editorial umbrella for the author's thinking and work; professional material does not require a separate portfolio or “case study” content type. The author is not required to identify as a professional writer.

### Voice and quality

- Preserve the author's conversational style, dry humor, personal cadence, authentic vocabulary, uncertainty, and unusual connections.
- Improve clarity without flattening personality into generic “thought leadership.”
- ChatGPT is a collaborative editor and thinking partner first. Explore, question, challenge assumptions, find strong ideas, and then draft when asked.
- Seek approval before adding major ideas or changing the author's intended meaning.
- Never invent lived experience, quotations, evidence, credentials, results, conviction, or confidence.
- Separate source claims, personal interpretation, and proposed framing.
- Distinguish philosophical or metaphysical belief from established research.
- Avoid padded introductions, keyword stuffing, mandatory word counts, formulaic conclusions, and forced calls to action.
- Let the reader's job and subject determine the form.
- Editorial quality includes voice fidelity and reader value. Either may require revision.
- Present the strongest draft the available information supports. Before delivery, review it separately for voice, narrative flow, purpose, reader value, factual accuracy, originality, rhythm, repetition, and filler. Resolve identifiable weaknesses before Jason sees the draft.
- Reserve collaborative revisions for Jason’s preferences, new insights, unresolved evidence, and meaningful creative decisions. Flag any unresolved claim that affects publication readiness.

## Notes formats

These formats are flexible, not quotas.

**Field Note:** Short, nearly book-like, and sometimes built around one sharp thought. Use minimal subheadings and media.

**Deep Note:** A substantive exploration with structure, researched context, alternative perspectives, and citations when warranted.

**Experiment:** A real test or creation that explains the question, what was tried, observed results, and lessons. Include evidence and visuals when helpful.

All formats may be conversational and carefully edited. Content length and metadata should match the material rather than an arbitrary SEO target.

Professional work follows the same formats and standards:

- Use a **Field Note** for a short professional observation only when the material genuinely fits that form.
- Use a **Deep Note** for substantive professional work that benefits from researched context, evidence, nuance, or alternative perspectives.
- Use an **Experiment** when the work is best organized around a question, method, observations, evidence, and lessons.

Do not relabel professional Notes as portfolio entries or “case studies” by default. Be precise about contribution, collaborators, evidence, uncertainty, and supported results. The format follows the material rather than its professional or personal subject.

### Magnolia Deep Note reading preview (November 23, 2026)

[PR #15](https://github.com/JLyve/personal-website/pull/15) uses the Deep Note format. The December 4 copyedit is approved for preview. One H1 introduces the Note, nine short H2s mark changes in subject, and Markdown paragraph breaks preserve its conversational pacing.

The section count is specific to this Note. Jason approved the text of **Making Difficult Information Easier to Use** editorially on December 15. The approved metadata and share card are implemented in draft PR #19. Before public release, verify the performance claim against its underlying reporting and finish the publishing checklist. Keep the approved prose intact during audit and hold the publication date until confirmed. See the matching [reading preview in the Creative Brief](CREATIVE_BRIEF.md#magnolia-deep-note-reading-preview-november-23-2026).

## Reading annotations

Reading shares ideas encountered in other people's writing. Begin with the source and give enough context for the observation or question to make sense. Keep the source's ideas distinguishable from the author's response. Unfinished reading and material the author questions can both belong here.

Keep concise annotations in the collection. A longer entry can develop its annotation or use its own opening when the complete essay already introduces the idea. A separately titled commentary uses its own headline, optional subtitle as supplied, and author credit on the full page. Add links to relevant Notes or other Reading entries within the prose when the connection helps the reader. Introductory phrases for reflections are optional and can vary naturally.

Use the source title as the card heading, with the source author or publication credit beneath it when available. For a full essay, show **Read the essay: [essay title]** using the title displayed on the essay page. The visible text supplies the accessible name. Omit the essay link when the card has only an annotation. Keep **Original source** as a separate link on the essay page for a full essay or on the card for a standalone annotation.

Jason approved the author-edited **You Can Always Come Home** editorially on December 15, including the corrected opening in the current preview. Preserve the approved wording, paragraphs, headings, and emphasis. The Reading entry’s `dateAdded` is a collection-ordering field. Record publication timing only once confirmed. Keep fictional material in visibly labeled comparison views and keep private editorial records outside the repository. Production publication requires separate approval. Verify attribution and source destinations before adding approved entries.

On December 16, 2026, Jason approved keeping the Reading collection and essays text-only by default and ending routine use of book covers. Treat a text-only entry as complete. For future content, consider an image when it gives readers something meaningful to understand or see. Confirm the rights and the proposed use, supply useful alternative text when the image conveys information, and include any required credit. Follow the [image-handling workflow in the Project Guide](PROJECT_GUIDE.md#image-handling-for-future-content).

## Voice-first process

1. **Speak and capture:** The author dictates in ChatGPT or Wispr Flow. Raw recordings and transcripts may contain private material. Preserve an accessible original text or source link separately.
2. **Thinking session:** Act as a thinking partner. A simple idea or short Field Note may need only a conversation.
   - Before a substantial interview, agree with the author on a question limit for the first round. Six questions can work well, but the subject may call for fewer or more.
   - Ask one question at a time and let each answer guide the next. Challenge assumptions, explore counterarguments, point out contradictions, and preserve genuine uncertainty. Resist turning the first promising insight into a thesis. Follow useful tangents.
   - At each agreed stopping point, pause for an **editorial checkpoint**. What central insights are emerging? What is distinctive about the author’s contribution? Which tensions and counterarguments remain unresolved? When working from sources, what have we covered and what have we missed? What might readers gain? Would further questions materially deepen the discussion?
   - If a specific gap merits more exploration, propose a short, focused round and agree on its stopping point. The conversation can end without a Note. Once there’s enough material for a Note the author wants to pursue, end the interview and prepare the [five-question editorial brief](#five-question-editorial-brief) for Jason’s review and approval before drafting.
3. **Save intentionally:** Create or propose an Idea Inbox entry only when the author explicitly asks to preserve an idea. Never imply that saving succeeded without connector confirmation.
4. **Develop:** Agree on a provisional central insight, reader job, original contribution, weak points, evidence needs, and likely format. Label source interpretations and editorial additions.
5. **Draft and review:** Organize the prose, protect the author's voice, check material facts, and assess reader value and search intent when warranted. The author approves the precise final copy.
6. **Handoff:** Only approved copy moves to Codex as Markdown, MDX, or another explicitly approved format. Codex prepares Astro frontmatter, truthful SEO metadata and schema, optional imagery, internal links, and a Cloudflare preview pull request.
7. **Publish:** The owner reviews the live preview and explicitly approves merging into `main`. Cloudflare deploys approved merges. There is no automatic publication.

## Private Notion project workspace

The private Notion workspace separates different kinds of information so they are not mistaken for one another.

### Idea Inbox

The Idea Inbox is the source of truth for:

- captured ideas;
- unedited source transcripts or links;
- summaries;
- open editorial questions;
- drafts; and
- editorial progress.

It is not the source of truth for approved website design, behavior, public copy, or implementation requirements.

The same database has four filtered views. As an idea changes status, update the original Notion record in place to preserve its sources, drafts, and editorial history.

| View | Status filter |
| --- | --- |
| Idea Inbox | Captured |
| In Development | Exploring, Drafting, or Review |
| Published Library | Published, sorted by **Published Date** (newest first) |
| Parked Ideas | Parked |

Verify that the article is live at its public URL before marking it **Published**. Once verified, and with Jason's authorization, ChatGPT updates the status, records the actual publication date in **Published Date**, and saves the public URL in **Live Article**.

### Living Creative Direction

The Living Creative Direction document records the current private understanding of the website.

It separates information into:

- **Approved Decision:** Jason explicitly accepted the direction, making it eligible for promotion into the relevant GitHub project document.
- **Working Direction:** The direction is promising and may guide further exploration, but it is not approved for implementation.
- **Exploratory Idea:** The idea is worth discussing or testing, but it has not been accepted as a direction.

An Approved Decision in Notion does not automatically update GitHub or authorize Codex to implement it. The relevant GitHub project document must be updated, or Jason must explicitly authorize the specific implementation.

### Session Synopses

Session Synopses preserve:

- the conversation's arc;
- who contributed each idea;
- decisions and reframes;
- meaningful quotes;
- open threads; and
- possible next steps.

Synopses are historical records. They do not override the Living Creative Direction or the GitHub project documents.

Create a synopsis only when the conversation contains a decision, reframe, resolved question, meaningful insight, or other information that would be costly to lose. Do not create one for routine questions or minor revisions.

### Source hierarchy

`docs/PROJECT_GUIDE.md` defines the full decision hierarchy.

For editorial work:

1. GitHub project documents govern approved implementation and publication.
2. The Living Creative Direction governs the current private discussion.
3. The Idea Inbox governs idea and draft status.
4. Session Synopses explain how the thinking developed.

If these sources conflict, surface the mismatch to Jason. Do not infer which source should win from its edit date.

ChatGPT is the conversation layer, Notion is the private thinking and storage layer, Codex is the implementation layer, GitHub is the approved source and change history, and Cloudflare Pages is the publishing layer.

Connection does not imply synchronization or publication. Every transfer remains intentional and approved.

## Private intake

Keep the original transcript or source link with the private draft. Add a concise summary, useful connections, a reader-job hypothesis, editorial questions, and the approved copy when applicable. Keep workspace access details and internal database configuration with the private records.

## Five-question editorial brief

1. What is the reader's job: solve, understand, reflect, or discover?
2. What is the central promise or useful idea?
3. What is distinctly the author's: experience, perspective, or original analysis?
4. What requires evidence, correction, or nuance? Is the Note search-led or perspective-led?
5. What natural next step or related thread might help the reader?

Apply this proportionally. A 200-word Field Note should not require a large strategy document. An idea may remain Parked indefinitely.

## Publishing checklist

Before publicly releasing a Note or Reading essay, confirm the applicable items below. Editorial approval settles the text. Confirm production publication and the release timing separately.

- accurate title and summary;
- legible slug;
- author attribution;
- actual initial publication date when the content model requires it or when displayed. Magnolia’s published Note requires one, and the Reading essay currently omits a publication-date field;
- updated date only for meaningful changes;
- approved text, including any optional Marginalia;
- appropriate topics and format;
- unique SEO title and meta description;
- correct canonical URL;
- sensible semantic headings;
- accessible links and optional images;
- truthful `BlogPosting` structured data for Notes or `Article` for Reading essays, and separate attribution for the source work; and
- nonmisleading social metadata.

Do not use placeholder claims or fictional author quotations.

Cite external sources when they provide necessary support. Link related content when useful, not automatically.

## Website implementation boundary

The November 30, 2026 implementation preview uses `src/content/blog/` and the existing `/blog/` routes. It retires Projects as a separate content type and destination under PR #14. Use Notes for professional work and keep Reading and About separate. The proposed About wording and link are labeled for review in the preview.

### Optional Marginalia

Add `marginalia` as an optional plain-text field in a Note's YAML frontmatter when the author supplies and approves an annotation. Omit the field when there is no approved annotation. A short aside or follow-up question fits the inline reveal. Keep essential reading context in the Note itself. The site has no automatic annotation generation.

The collection displays the annotation in a native disclosure that starts closed and uses the same behavior across all three formats. Only the revealed text uses Reenie Beanie by James Grieshaber. The self-hosted Latin WOFF2 comes from Fontsource 5.3.0 and is accompanied by its [SIL Open Font License 1.1](../public/fonts/reenie-beanie/OFL.txt).

The separate Notes implementation preview uses explicitly labeled neutral fixtures outside the Markdown collection. The ordinary and combined readiness builds omit those fixtures. Jason approved public release of both articles through [PR #19](https://github.com/JLyve/personal-website/pull/19) on December 17, 2026. Both build from their normal collections. Magnolia uses the December 17, 2026 launch date. The Reading essay retains Jason's approved wording, including age 49. Its date added serves collection ordering.

Jason approved **What Is Worth Cultivating?** as a Deep Note on December 30, 2026. Preserve the article and all five contextual links. Reciprocal links remain deferred. See the [release candidate](PROJECT_GUIDE.md#what-is-worth-cultivating-release-candidate) for date confirmation and publication approval.

Draft material must not appear in generated production pages, the sitemap, site search, or feeds.

Repository files and deployments are public. Private material belongs in Notion or another appropriate private tool until editorial approval.

## Deferred choices

Deferred choices include:

- a future review of Notion sharing and permission settings;
- possible Wispr Flow retrieval automation;
- storage for raw audio;
- a possible content management system;
- publishing automation;
- versioned draft collaboration;
- future topical taxonomy and additional content without individual approval.

Do not build these without approval.
