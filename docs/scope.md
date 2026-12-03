# Final exam flashcard scope

Build an elementary, self-contained study deck for the December 3 exam, using the professor's December 1 outline and every subpart of the practice exam. The proposed [inventory](inventory.md) contains 174 cards across Lectures 10–16. The local repository now includes the authored cards and static review app. Publication uses the user-provided repository remote.

## Content and teaching style

Use the elementary framing established in the revised GAN and VAE guides throughout the remaining session. Start with what a model receives, what it produces, and what training changes. Introduce vocabulary through a concrete example before relying on notation. Prefer handwritten digits, short sentences, small vectors, and scalar calculations.

Each recall card asks one main question and reveals a short direct answer, usually one to three sentences. Supporting context is displayed below the complete revealed answer; essential exam facts belong in the main answer. Comparison cards may cover two related ideas when the distinction is the learning goal. Avoid unnecessary jargon, cute headings, preambles, and em dashes.

Each problem card includes all givens, a single clear task, and a hidden hint followed by a short worked solution. Explain one mathematical step at a time. Do not reveal the solution on the front. Drawing cards ask the student to sketch first and then reveal a small labeled diagram. There is no need for an in-app drawing canvas.

The deck includes vocabulary, principles, architecture sketches, conceptual comparisons, matrix bookkeeping, short calculations, error diagnosis, and method-selection scenarios. It will not simply copy the earlier guides' practice prompts. New practice-exam topics, especially conditional GANs and sparse autoencoders, need prerequisite explanations in their own cards.

Use the spoken outline to emphasize and exclude topics. Use the practice exam to preserve concrete required skills that the rough outline does not name. In particular, retain the supplied RNN derivative exercise, the supplied classical MoE loss, and feature-map shape bookkeeping, without adding their advanced derivations. The inventory records the exclusions and corrections explicitly.

## Design reference

Use the ML Theory “Midterm” app as the visual reference. Its design uses a white background, system sans-serif type, thin gray borders, restrained buttons, a question grid, and a focused review view. The older NNDL flashcards provide useful filtering behavior, but their decorative heading and colored tile design are not the visual reference.

Use a plain title such as “NNDL final review.” Keep the screen centered on questions and answers. Preserve readable mobile layouts and mathematical rendering. Diagrams should use simple labeled shapes and arrows.

## Application behavior

| Area | First version |
|---|---|
| Browse | Question grid with lecture/topic labels; open any card for focused review |
| Review | Previous/next, direct answer reveal, optional context, and progressive hints/steps on problems |
| Find | Lecture filter, card-type filter, and text search that work together |
| Order | Lecture/topic order by default; shuffle the current filtered deck |
| Priority | Reversible per-card flag, visible in grid and review; “Prioritized only” filter and count |
| Math | Render formulas properly; show errors during validation rather than shipping raw or broken LaTeX |
| Diagrams | Render answer diagrams without requiring the source slides |
| Input | Pointer/touch controls, keyboard navigation, visible focus, and labeled controls |
| State | Persist priority flags in browser storage using stable card IDs and a final-deck-specific key |

Keep review priority simple. A flag means “I want extra review,” not “I have failed this card” or “this card is likely to be on the exam.” Flags begin unset and are controlled by the student. Viewing an answer, advancing, shuffling, or refreshing must not silently clear them.

In focused review, show a “Prioritize” button that becomes “Prioritized” when active. In the grid, give each card a separate flag control that does not also open the card. Do not nest one interactive button inside another.

The priority filter combines with lecture, type, and search filters. If no cards match, show a clear empty state with a way to return to all cards. If a flag is removed while reviewing prioritized cards, keep the position on the next available card and handle the last card gracefully. Shuffling and filtering must not attach a flag or revealed answer to the wrong card.

Flags persist on the same browser and site origin. They do not automatically sync across devices; clearing site data can remove them. Stable IDs should survive card wording edits and ordering changes. Corrupt or unavailable browser storage must not prevent the deck from loading. A download/restore option for flags is a useful follow-up, rather than a requirement for the first exam-ready version.

Automatic spaced-repetition scheduling, user accounts, a backend, drawing recognition, and an expanded grading system are outside the first version. The requested manual-priority feature does not require them.

## Card data

Keep content separate from rendering. Reuse the useful fact/exercise structure of the reference app and add lecture and card-type metadata. Each card needs a stable ID, lecture/topic, question, source locator, and either a short answer with optional context or a problem setup with hint/solution steps. Drawing cards also need a diagram. Practice-exam alignment can be metadata rather than extra on-screen clutter.

Keep source references compact, for example “Lecture 13, p. 11” or “Practice 7b.” Distinguish lecture-derived facts from new practice applications. Card order and array position are not persistent identifiers. Store the user's flags separately from the published card data.

## Implementation sequence

1. **Finalize coverage.** Use the 168-front inventory and its complete practice crosswalk. Remove redundant fronts only if the same skill remains explicitly covered. Keep the exclusions visible in planning.
2. **Author and check answers.** Draft exam-linked concepts and their prerequisites first. Develop problems with small complete setups, hints, and worked answers. Check technical accuracy and elementary wording, especially GAN/VAE explanations and the topics newly introduced by the practice exam.
3. **Build the app locally.** Adapt the reference app's austere layout and progressive reveals. Add filters, search, diagrams, and manual-priority state. Use a small static frontend with no server-side account system. The existing React/TypeScript/math-rendering approach is a suitable starting point; avoid copying stale dependency assumptions without checking the build.
4. **Validate a review session.** Check content coverage and numerical answers, then exercise the real browsing, reveal, shuffle, filter, priority, refresh, keyboard, and mobile flows.
5. **Publish to GitHub Pages.** Create the dedicated repository `nndl-final-flashcards` if that name is available. Publish only the app and its authored card data, not the course PDF collection. Set up one consistent build/deployment path, push using the configured signing/authentication, and verify the deployed site rather than only the local build.

A dedicated repository keeps this deployment independent of the old midterm apps. The user supplied `git@github.com:rumeetgoradia/nndl-final-flashcards.git`; it is configured as origin. Repository visibility and the resulting site's audience must be explicit during setup; hosting on GitHub does not itself settle that choice. Check current account access and Pages configuration when performing deployment, rather than relying on the authentication failures recorded in the older chats.

## Completion checks

- All 32 practice subparts map to finished cards; the spoken-outline topics and declared exclusions match the inventory.
- All cards include enough setup to answer without opening slides or remembering another card's notation.
- GAN losses, update ownership, and gradient paths are correct. VAE reconstruction, prior sampling, and the two loss purposes are clearly distinguished.
- RNN supplied-formula calculations, attention shapes and complexity, adapter counts, receptive fields, and any numerical examples are checked independently.
- Sparse codes are distinguished from sparse weights; conditional GAN explanations do not promise elimination of mode collapse.
- Formulas render without errors; diagrams and long answers remain legible on mobile.
- Priorities survive refresh and content reordering, work with all filters, and remain attached to stable IDs. Unmarking the final filtered card produces a usable empty state.
- Answer/hint reveal state resets on navigation and does not leak between cards. Controls work with keyboard and touch.
- The production build succeeds, deployment completes, and the live URL loads the intended deck and assets.

## Current deliverables

The [card inventory](inventory.md) lists every proposed front and the practice-exam mapping. This scope defines the teaching style, application behavior, review-priority feature, and implementation/deployment sequence. The existing LaTeX guides and midterm apps remain the reference materials for implementation.
