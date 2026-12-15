# General Mindset Module and Illustration Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a general "Mindset im Berufsalltag" module, three new diagram kinds, and go through all 62 existing lessons once to add illustrating diagrams and close completeness gaps.

**Architecture:** Content stays pure typed data in `src/data/modules/`. Three new `TheoryBlock` kinds get one small component each, wired into the exhaustive switch in `TheoryBlockView.tsx`. The pass over existing lessons edits only the module files; glossary entries are merged centrally.

**Tech Stack:** React 19, TypeScript strict, Tailwind v4, Vite 8 (rolldown), oxlint, Prettier.

**Spec:** `docs/superpowers/specs/2026-12-15-mindset-module-and-illustration-pass-design.md`

## Global Constraints

- Content strings German, code and comments English.
- Quotation marks in content follow the existing files: opening `„`, closing `"`, inside single-quoted TS strings.
- Exercise ids are never changed; new ids follow `<lessonId>-q<n>`, `-s<n>`, `-f<n>` as the neighbouring modules do.
- Lesson standard from the README: `keypoints` is the last theory block, a `phrases` block exists, three to five `example` blocks each with `note`, at least one diagram; exercises end with a scenario from customer work and a freetext transfer task.
- A diagram only shows content the lesson text already states.
- No browser, no Playwright (learner's standing rule). Verification is typecheck, lint, build and the audit script.
- At most two subagents in total.
- No commit unless the learner asks.

## Review Focus

- A `cycle` with three stations and one with six both lay out without overlap on a phone width (the component must not assume four).
- A `circles` block with two rings instead of three renders without an empty ring.
- A `spectrum` with no highlighted zone renders all zones neutral.
- Long German compound words in diagram labels wrap instead of overflowing (`hyphens-auto` / `break-words`).
- An added diagram placed after the `keypoints` block breaks the lesson standard — the audit script flags `last!=keypoints`.

These are checked by reading the components against the cases and by the audit script; the project has no test runner and none is added.

---

### Task 1: Three new diagram kinds

**Files:**
- Modify: `src/types/content.ts`
- Create: `src/features/modules/components/theory/diagrams/CycleDiagram.tsx`
- Create: `src/features/modules/components/theory/diagrams/CirclesDiagram.tsx`
- Create: `src/features/modules/components/theory/diagrams/SpectrumDiagram.tsx`
- Modify: `src/features/modules/components/theory/TheoryBlockView.tsx`

**Interfaces — produces these `TheoryBlock` members:**

```ts
/** A closed loop of three to six stations, e.g. thought, feeling, behaviour, result */
| { kind: 'cycle'; title: string; steps: CycleStep[]; center?: string; caption?: string }
/** Two or three nested rings, listed from the innermost outwards */
| { kind: 'circles'; title: string; rings: CircleRing[]; caption?: string }
/** A scale between two poles with three to five zones in order */
| { kind: 'spectrum'; title: string; lowPole: string; highPole: string; zones: SpectrumZone[]; caption?: string }

export interface CycleStep { label: string; text?: string }
export interface CircleRing { label: string; items: string[] }
export interface SpectrumZone { label: string; text: string; highlight?: boolean }
```

- [ ] Add the three union members and three interfaces to `content.ts`.
- [ ] `CycleDiagram`: numbered stations in reading order joined by arrows, the last one visibly returning to the first; `center` shown as what the loop produces. Vertical on phones.
- [ ] `CirclesDiagram`: nested rounded boxes, innermost highlighted in brand colour, each ring's label and items readable at phone width.
- [ ] `SpectrumDiagram`: pole labels at both ends of a bar, zones as equal columns under it (stacked on phones), highlighted zone with the brand border used by `MatrixDiagram`.
- [ ] Wire the three cases into `TheoryBlockView.tsx`.
- [ ] Run `npm run typecheck && npm run lint` — expected: no errors.

### Task 2: Pass over existing lessons (two agents, parallel with Task 3)

**Files:** Agent A modifies `src/data/modules/01-…` to `10-…`; Agent B modifies `11-…` to `19-…`. Nothing else.

- [ ] Per lesson: add diagram blocks where a model, sequence, contrast or hierarchy has no picture; fix clear factual errors and broken cross-references; keep the lesson standard.
- [ ] Each agent runs Prettier on its files and the audit script, and reports: diagrams added per lesson, fixes, content gaps, glossary proposals (`term`, `definition`, `lessonId`) for lessons without a term.

### Task 3: Module `everyday-mindset`

**Files:**
- Create: `src/data/modules/20-everyday-mindset.ts` (export `everydayMindset: Module`)
- Modify: `src/data/modules/index.ts` (import; insert after `salaryNegotiation`)

Lessons and their lead diagram: `everyday-inner-critic` (`cycle`), `everyday-influence` (`circles`), `everyday-setbacks` (`flow` plus one more), `everyday-boundaries` (`spectrum`). Each lesson: 4 quiz, 2 scenario, 2 freetext.

- [ ] Write the four lessons to the lesson standard.
- [ ] Register the module.
- [ ] Run the audit script — expected: no `!!` flags on the four lessons, no duplicate ids.

### Task 4: Glossary, README, track summary

**Files:** `src/data/glossary.ts`, `README.md`, `src/features/dashboard/DashboardPage.tsx` (only if the track summary names a module count or topic list).

- [ ] Add glossary terms for the four new lessons and merge the agents' proposals, keeping the file's existing sort order.
- [ ] README: 20 modules, mindset in the communication track list, three new diagram kinds in the diagram list.

### Task 5: Verification

- [ ] `npm run format`, `npm run typecheck`, `npm run lint`, `npm run build` — all clean.
- [ ] Audit script over all 66 lessons: only the two known `examples>5` exceptions, no duplicate ids, no broken glossary links, every lesson has a glossary term.
- [ ] Read the diff of two agent-edited modules per agent for diagrams that invent or merely duplicate content.
