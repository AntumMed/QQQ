# Pediatric Mastery Module

A question-bank–style web app for practising **high-yield pediatrics MCQs** for the **USMLE Step 2 CK** and **Postgraduate (PG) entrance examinations**.

It is a static website (plain HTML, CSS and JavaScript, with no build step and no dependencies), so it runs on **GitHub Pages**, any static host, or locally by opening `index.html`.

---

## Features

| Area | What it does |
|---|---|
| **Welcome screen** | Opens with the **PEDIATRIC MASTERY MODULE** tile, which leads to mode selection. |
| **Practice Mode** | Untimed tutor mode. Pick any chapters. Each answer is marked correct or incorrect at once, and the explanation panel appears below the question: explanation, *how to approach*, *high-yield points*, *educational objective* and references. |
| **Test Mode** | Timed at **90 seconds per question**, with **20–50 questions** per block. Questions come from the chapters you choose or at random from all chapters. There are two timer styles: **block timer** (90 s × N, move freely between questions) or **strict 90 s per question** (auto-advances, no going back). |
| **Results** | Score ring, correct/incorrect/omitted counts, time used, a by-chapter table and a per-question breakdown. |
| **Review** | *Review mistakes* (incorrect + omitted) or *review all*, with full explanations. Any row in the breakdown opens that question. |
| **Exam-style interface** | Navy top and bottom bars, numbered item list, mark/flag, strike-out of options, lab-values panel, font size, night mode and keyboard shortcuts. |
| **Progress** | Per-question statistics, marked questions, block history and resume after refresh, all saved in the browser's `localStorage`. |
| **Filters** | Question style (Step 2 CK / PG), question type, status (unused / incorrect / marked) and order. |

### Keyboard shortcuts (question screen)

`A`–`E` or `1`–`5` select an answer · `→` / `N` next · `←` / `P` previous · `M` mark · `Esc` closes dialogs.

---

## Content

- **24 chapters** following the chapter structure (and yield ratings) of a standard PG pediatrics review, in three sections: General Pediatrics, Neonatology and Systemic Pediatrics.
- **1,545 original questions**: USMLE-style clinical vignettes (5 options) and PG-style one-liners (4 options), each with an explanation, approach, high-yield points and references.
- **8 question types**, each filterable in Practice and Test setup:

  | Type | What it asks |
  |---|---|
  | Diagnosis | Vignettes with distracting details; name the diagnosis |
  | Next best step | What to do next in management or work-up |
  | Investigation of choice | The single best test |
  | Treatment of choice | Drug, dose, procedure or guideline-based therapy |
  | Complications | What can go wrong, and when |
  | Severity / classification | Staging, grading and classification systems |
  | Etiology / pathogenesis | Cause, organism, gene or mechanism |
  | High-yield facts | Rapid-recall one-liners |
- References point to **Nelson Textbook of Pediatrics (21e)**, **Ghai Essential Pediatrics**, **First Aid for the USMLE Step 2 CK** and current guidelines, including AHA/AAP 2025 resuscitation (NRP 9th ed.), GINA 2025, WHO 2023 wasting/nutritional oedema, ISPAD 2022 DKA, AAP 2022 hyperbilirubinemia, AAP 2021 febrile infant, AHA 2024 Kawasaki, IPNA 2020 nephrotic syndrome, ASH 2019 ITP and WHO 2022 pediatric TB.
- All questions are **written from scratch**. No MCQ text is copied from any book.

> For self-assessment only. This is not a substitute for clinical judgment or for the latest local guidelines.

---

## Project structure

```
pediatric-mastery-module/
├── index.html                  # entry point (loads scripts in order)
├── assets/
│   ├── css/styles.css          # all styles (light + night theme, responsive)
│   └── js/
│       ├── pmm.js              # namespace, question registration, option ordering
│       ├── store.js            # localStorage persistence (with in-memory fallback)
│       ├── engine.js           # pools, sessions, scoring (no DOM)
│       ├── ui.js               # all views + event handling
│       ├── app.js              # bootstrap + hash router
│       └── data/
│           ├── chapters.js     # 24-chapter map with Ghai/Nelson cross-references
│           ├── labs.js         # lab reference values panel
│           └── questions/      # chNN-name.js (core) + chNN-name-2.js (expanded bank) per chapter
├── tools/validate.js           # question-bank validator (Node, no dependencies)
├── docs/QUESTION_FORMAT.md     # how to write/add questions
└── .github/workflows/pages.yml # CI: validate + deploy to GitHub Pages
```

Routes (hash-based, so they work on GitHub Pages without server configuration):
`#/` welcome · `#/modes` · `#/practice` · `#/test` · `#/session` · `#/results/:id` · `#/review/:id/:filter` · `#/performance`

---

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Validate the question bank (Node 18+):

```bash
node tools/validate.js
```

---

## Deploy to GitHub Pages

1. Create a new repository on GitHub and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Pediatric Mastery Module"
   git branch -M main
   git remote add origin https://github.com/<your-username>/pediatric-mastery-module.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) validates the question bank and publishes the site on every push to `main`. The URL will be `https://<your-username>.github.io/pediatric-mastery-module/`.

(Alternatively, choose **Deploy from a branch → main / (root)**; the site needs no build.)

---

## Adding questions

See **[docs/QUESTION_FORMAT.md](docs/QUESTION_FORMAT.md)**. In short, append a row to the relevant chapter's `-2.js` file (compact format) and run `node tools/validate.js`.

---

## License

Code: MIT (see `LICENSE`). Question content © the author; for personal and educational use.
