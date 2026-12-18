# KommPro

A learning app for business communication and presentation skills (German content): solid theory, interactive exercises, and hands-on speaking drills.

## Features

- **24 learning modules** in four tracks: mindset (the models behind everything else — growth mindset and the four stages of competence, Hawkins' scale of consciousness as a vocabulary for self-observation with its limits stated plainly, and the comfort, learning and panic zones — plus a module on Bodo Schäfer's work: all 30 of his "Gesetze der Gewinner" as a clickable catalogue with a research check and a way to pick three, and three of his principles put to a practical test — deciding and starting within 72 hours, the success journal as a record of evidence, and constant learning through habits — and a module on Napoleon Hill’s "Think and Grow Rich": all 13 steps as a clickable catalogue sorted by how well they hold up, with the unproven origin story stated plainly, and three steps put to a practical test — the definite goal in six steps corrected by mental contrasting (WOOP), the mastermind group as a peer-consulting round, and persistence with its counterpart, knowing when to stop), communication (basics, listening, feedback, written communication, meetings, conflict, negotiation, salary negotiation with your own employer — from the meeting-request email through preparation, the inner stance of a negotiating partner instead of a supplicant, and the conversation to the follow-up, and an everyday-mindset module on the inner critic, the circle of influence, handling mistakes and criticism, and setting boundaries), presentation (structure, storytelling, rhetoric, speech delivery, body language, slide design, and a stage-mindset module on presenting as a host instead of an examinee, committing to a clear statement, staying capable when things go wrong, and building stage confidence step by step), and IT consulting (qualification-interview preparation for a consultant/Mendix-developer role with pre-sales and workshop duties, a module on presenting your own workshop experience so that a senior role is believable, sales psychology, the biggest interview pitfalls in content, language, and behavior, plus an interview-mindset module on inner stance, nerves, pressure, and routines)
- **Guided lessons**: readable theory (key-point boxes, good/bad examples with a note on why the better version works, tables, ready-to-use phrases, diagrams) followed by a guided exercise run
- **Diagrams as content blocks**: message square, iceberg, pyramid principle, negotiation range (ZOPA), step flow, closed cycle, nested circles, a spectrum between two poles, an interactive ladder of levels that opens a detail per level, four-field matrix, escalation stairs, and before/after slide mock-ups — all drawn from typed data, responsive, with dark mode
- **Three exercise types**: quizzes with explanations, scenario exercises with rated choices, and free-text tasks with sample solutions and self-assessment checklists
- **Training center**: interview trainer (five question sets incl. technical Mendix, workshop-experience and pressure questions, a mixed random interview, probing follow-ups, optional local recording, and a "weak spots" round driven by remembered self-assessments), pitch timer with reflection checklists, and an impulse-word drill for spontaneous speaking
- **Interview dossier**: empty fill-in pages for the learner's own material — a reusable profile (SEAT pitch, STAR stories, evidence list, standard answers, if-then plans) and one prep sheet per interview (research, requirement-to-evidence matrix, questions, terms, checklist, debrief), printable
- **Progress tracking** per exercise, lesson, and module — persisted in `localStorage`, no backend required; the dossier and the trainer self-assessments live in separate stores, so resetting progress never deletes personal content

## Tech stack

- React 19 + TypeScript (strict), Vite
- Tailwind CSS v4
- react-router-dom, zustand (persist)
- oxlint + Prettier

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server             |
| `npm run build`     | Type-check and build for prod    |
| `npm run lint`      | Run oxlint                       |
| `npm run typecheck` | Run the TypeScript compiler only |
| `npm run format`    | Format `src/` with Prettier      |

## Project structure

```
src/
  app/        Router and central route builders
  types/      Domain types (modules, lessons, exercises)
  data/       Learning content (pure typed data) and drills
  features/   Feature slices: dashboard, modules, exercises, training, dossier, progress
  components/ Shared layout and UI primitives
  lib/        Small utilities
```

Content lives in `src/data/modules/` as typed TypeScript files — adding a module means adding one file and registering it in `src/data/modules/index.ts`.

## Lesson standard

Every lesson follows the same build-up; `basics-four-sides` in `01-communication-basics.ts` is the reference:

1. An opening situation from working life in which the topic goes wrong
2. The model or core idea, with a diagram where a picture explains it better
3. Typical mistakes: how to recognise them in yourself, and the remedy
4. Three to five good/bad examples, each with a `note`
5. A short procedure for the moment itself
6. A `phrases` block ("Sätze zum Mitnehmen")
7. A `keypoints` block as the last block

Two lessons in module 13 keep more than five examples on purpose: `quali-classic-questions` and `quali-reference-call` are question catalogues, and their question-and-answer pairs are the content.

Exercises end with a scenario from customer work and a transfer task that applies the lesson to a situation of the learner's own. Exercise ids are never changed: progress and saved answers are stored under them.

Block kinds are defined in `src/types/content.ts` (`TheoryBlock`) and rendered in `src/features/modules/components/theory/`.
