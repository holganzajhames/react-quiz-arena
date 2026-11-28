# React Quiz Arena

Retrospective reproduction of the shared React Quiz Arena lab, built and tested with AI assistance. This repository preserves all 17 required build, bug-fix, and challenge commits, plus a final submission-preparation commit.

## Start

```sh
npm ci
npm run dev
```

Open the URL Vite prints. Run `npm run lint` and `npm run build` to verify.

## Verification

- All ten prediction experiments were executed at their relevant stages in Chromium and observations recorded in ANSWERS.md (P5's literal change retains the original focusing effect).
- All five bugs were reproduced and fixed, one commit each.
- Number keys, shuffle, and the 50/50 lifeline were tested in Chromium.
- Final Hard-mode playthrough achieved 120/120, with leaderboard and difficulty persisted across refresh and a new lifeline on replay.
- ESLint and production build passed.

## GitHub and submission

The staged retrospective project is published at https://github.com/holganzajhames/react-quiz-arena. This is an AI-assisted project; no Teams submission has been made.

Use `git log --oneline --reverse` to inspect the staged retrospective commits.
