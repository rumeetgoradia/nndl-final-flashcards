# NNDL final flashcards

168 self-contained cards for Lectures 10–16: recall, conceptual explanations, architecture sketches, calculations, and practice applications. Answers use elementary examples and introduce notation gradually. The complete front inventory and scope are in `docs/`.

## Run locally

```sh
npm start
```

Open http://127.0.0.1:8016. This is a static site with no install or build step. Math rendering and fonts are bundled locally using KaTeX (MIT license in `vendor/katex/LICENSE`).

## Study controls

Filter by lecture or card type, search, or shuffle the matching cards. Open a question for focused review. Calculation cards include givens, a hidden hint, and progressive solution reveals. Architecture cards reveal a schematic after their answer.

Use **Prioritize** to mark a card for extra review, and **Prioritized only** to study those cards. Flags survive refresh in the same browser; they do not sync across devices. Clearing browser site data may remove them. Viewing an answer never clears a flag.

In focused review, when focus is on the heading or page: left/right navigate, Space reveals, and P toggles priority. Native buttons retain their usual keyboard behavior.

## Validation

```sh
npm test
```

Tests check card IDs and inventory coverage, all 32 practice subparts, formula rendering, supplied problem setups, diagram coverage, filters, priority persistence/failure handling, and navigation after removing a prioritized card.

## GitHub Pages

The repository uses `main` and serves its root directly, without a build. In Pages settings, use **Deploy from a branch**, branch **main**, folder **/(root)**. All asset paths are relative, so a repository path is supported. Do not mix this branch deployment with a separate Actions build.

Course source PDFs are intentionally not bundled. References identify the lecture or practice question; the cards themselves contain the setup needed to study.
