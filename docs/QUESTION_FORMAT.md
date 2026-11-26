# Question format

There are two formats. Both register questions into the same bank.

## 1. Object format (core files `chNN-name.js`)

Each core chapter file in `assets/js/data/questions/` calls `PMM.addQuestions(chapterId, [ ... ])` with an array of question objects:

```js
{
  exam: 'USMLE',                 // 'USMLE' | 'PG' | 'Both'  (drives the style filter)
  topic: 'Kawasaki disease',     // short sub-topic label (shown after answering)
  stem: `<p>Clinical vignette…</p><p>Which is the most appropriate…?</p>`,
  opts: [`Option text`, `…`],    // 4–6 options; USMLE style usually 5, PG style 4
  ans: 2,                        // zero-based index of the correct option AS WRITTEN
  exp: `<p>Why the answer is right, and why the distractors are wrong…</p>`,
  app: `How to approach / reason through the question.`,
  hy: [`High-yield point 1`, `High-yield point 2`, `…`],
  obj: `One-sentence educational objective.`,
  ref: `Nelson 21e, Part … — Chapter title; Ghai Essential Pediatrics, Ch …; Guideline (year)`,
  keepOrder: false               // optional: true keeps the authored option order
}
```

## 2. Compact format (expanded files `chNN-name-2.js`)

The expanded banks use one array per question, to keep files short:

```js
PMM.addQ(13, [
  // [exam, type, stem, options, ans, exp, app, highYield, ref?]
  ['U', 'tx', `Vignette…</p><p>What is the treatment of choice?`,
   `Correct option|Distractor 1|Distractor 2|Distractor 3|Distractor 4`, 0,
   `Explanation…`, `One-line approach.`, `High-yield 1|High-yield 2`],
]);
```

- `exam`: `'U'` (USMLE), `'P'` (PG) or `'B'` (both).
- `type`: `dx` diagnosis · `next` next best step · `inv` investigation of choice · `tx` treatment of choice · `comp` complications · `sev` severity/classification · `etio` etiology/pathogenesis · `fact` high-yield fact.
- `stem`: a leading `<p>` is added automatically; use `</p><p>` to separate the vignette from the question.
- `options` and `highYield`: pipe-separated strings (or arrays). Do not use `|` inside an option.
- `ans`: zero-based index as written (by convention the correct option is written first; display order is shuffled).
- `ref` is optional; if omitted, the chapter's Nelson and Ghai references are shown.

Questions without a `type` (older object-format questions) are classified automatically from the wording of the stem.

## IDs

IDs are `C<chapter>-<n>` and continue across all files of a chapter in the order the scripts load in `index.html` (core file, then `-2` file, then `extra-clinical-reasoning.js`).

## Rules

1. **Append only, and only to the last file loaded for a chapter.** IDs are generated from chapter and position (`C13-004`), and saved progress is keyed by ID. Inserting or deleting earlier changes later IDs.
2. **Never refer to an option by letter** ("option B") in any text. Options are shown in a fixed pseudo-random order seeded by the question ID, so the correct letter is spread across A–E. Options that form a numeric sequence (ages, doses, values) automatically keep their authored order.
3. **Write original text.** Do not copy MCQs or passages from books. Paraphrase concepts and cite the source chapter.
4. Text fields accept simple HTML (`<p>`, `<b>`, `<i>`, `<table>`, `<ul>`). Escape `<` as `&lt;` and `>` as `&gt;` when you mean the symbol. Scripts and inline event handlers are rejected by the validator.
5. Use template literals (backticks) for text so apostrophes and quotes need no escaping. Do not use backticks or `${` inside the text.
6. Cite the **latest guideline** when a recommendation has changed, and name it with its year.

## Adding a new chapter

1. Add an entry to `assets/js/data/chapters.js`.
2. Create `assets/js/data/questions/chNN-name.js`.
3. Add a `<script>` tag for it in `index.html` (after the existing question files, before `store.js`).
4. Run `node tools/validate.js`.
