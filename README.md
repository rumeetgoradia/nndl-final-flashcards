# NNDL final flashcards

174 self-contained cards for Lectures 10–16: recall, conceptual explanations, architecture sketches, calculations, and practice applications. Answers use elementary examples and introduce notation gradually. The complete front inventory and scope are in `docs/`.

## Run locally

```sh
npm start
```

Open http://127.0.0.1:8016. This is a static site with no install or build step. Math rendering and fonts are bundled locally using KaTeX (MIT license in `vendor/katex/LICENSE`).

## Study controls

Filter by lecture, practice-exam question, or card type; search all card content or shuffle the matching cards. Select **Study these cards** or open any question for focused review. Use **Jump to card** to move directly within the filtered deck. Exam subpart references appear on linked cards.

Concept cards reveal a complete answer at once, followed by visible supporting context. Calculation cards retain progressive steps and a hidden hint, with a **Reveal full answer** shortcut. **Hide answer** lets you retry. Architecture and receptive-field cards reveal a schematic after their answer.

Use **Prioritize** to mark a card for extra review, and **Prioritized only** to study those cards. Flags survive refresh in the same browser; they do not sync across devices. Clearing browser site data may remove them. Viewing an answer never clears a flag.

In focused review, when focus is on the heading or page: left/right navigate, Space reveals, P toggles priority, and Escape returns to the card grid. Native buttons retain their usual keyboard behavior.

## Validation

```sh
npm test
```

Tests check card IDs and inventory coverage, all 32 practice subparts, formula rendering, supplied problem setups, diagram coverage, filters, priority persistence/failure handling, and navigation after removing a prioritized card.

## GitHub Pages

The repository uses `main` and serves its root directly, without a build. In Pages settings, use **Deploy from a branch**, branch **main**, folder **/(root)**. All asset paths are relative, so a repository path is supported. Do not mix this branch deployment with a separate Actions build.

Coverage was audited against all 32 practice subparts, the official solutions, and the guided study discussion. The six added cards target cached decoding cost, GAN expectation interpretation, receptive-field tracing, repeated-input VAE sampling, overcomplete sparse codes, and feature intervention.

Course source PDFs are intentionally not bundled. References identify the lecture or practice question; the cards themselves contain the setup needed to study.
