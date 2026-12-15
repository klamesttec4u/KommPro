# General mindset module and illustration pass — design

Date: 2026-12-15

## Intent

KommPro already has a mindset module, but it only covers the job interview
(`interview-mindset`, consulting track). The learner wants a **general** mindset
module for everyday working life, and wants every existing lesson checked once
more for completeness — in particular that each idea that is easier to see than
to read has a picture that illustrates it.

## Goals

1. A new module "Mindset im Berufsalltag" in the communication track, four
   lessons, each following the lesson standard in the README.
2. Every existing lesson (62 in 19 modules) read once for content: more
   diagrams where a model, a process or a contrast is only described in text
   or a table; small factual or wording errors fixed; bigger gaps reported.
3. Glossary terms for the new module and for the 14 lessons that have none.
4. Three new diagram kinds, so pictures are not forced into shapes that do not
   fit.

## Non-goals

- No photos or stock illustrations. "Bilder" means diagrams drawn from typed
  data, like the eight kinds the app already has (responsive, dark mode, no
  asset files).
- No new lessons in existing modules. Missing topics are reported as a list
  for the learner to decide on.
- No changes to the trainer, the dossier or the progress stores.

## Anti-goals

- Diagrams as decoration: a diagram that repeats a table one block away, or
  that invents content the lesson text does not carry.
- Changing an exercise id (progress and saved answers hang on them).
- Overlap with `interview-mindset` or `body-nerves`: the new module is about
  daily work, not the interview and not stage fright.

## Approaches

1. **Reuse the eight existing diagram kinds only.** Cheapest, but the mindset
   topics need a loop (thought → feeling → behaviour → result), nested circles
   (control / influence / concern) and a scale between two poles
   (passive – assertive – aggressive). Squeezed into `flow` or `matrix` they
   would show the wrong shape.
2. **Add three new kinds (`cycle`, `circles`, `spectrum`) and use all eleven in
   the pass.** Chosen. Small components in the existing style; the new kinds
   also fit existing lessons (e.g. mid-level tension in `mindset-nerves`,
   controllables in `mindset-routine`).
3. **Real image files (SVG illustrations per lesson).** Rejected: 62 hand-made
   assets with no shared data model, no dark mode for free, and nothing a
   content author can edit as text.

## New module: `everyday-mindset`

File `src/data/modules/20-everyday-mindset.ts`, category `communication`,
placed after `salary-negotiation` in the catalogue. Lessons:

| id | Topic |
| --- | --- |
| `everyday-inner-critic` | Inner critic and beliefs: how self-talk steers how you come across in meetings; thought–feeling–behaviour loop (`cycle`) |
| `everyday-influence` | Circle of influence instead of victim stance: acting when customer, project or boss put on pressure (`circles`) |
| `everyday-setbacks` | Mistakes, criticism and setbacks: taking them in without shrinking or defending |
| `everyday-boundaries` | Perfectionism, comparing yourself, saying no (`spectrum` passive–assertive–aggressive) |

Each lesson: opening situation, model with diagram, typical mistakes, three to
five examples with `note`, procedure, `phrases`, `keypoints` last; exercises
4 quiz, 2 scenario, 2 freetext, ending with a customer-work scenario and a
transfer task. Exercise ids `<lessonId>-q<n>` etc. as in the other modules.

## New diagram kinds

- `cycle`: three to six stations in a closed loop, each `label` + optional
  `text`; optional `center` label for what the loop produces.
- `circles`: two or three nested rings from inside out, each `label` + `items`;
  the innermost ring is the highlighted one.
- `spectrum`: a scale between two named poles with three to five zones, each
  `label` + `text`, one of them optionally `highlight`.

Types in `src/types/content.ts`, components under
`src/features/modules/components/theory/diagrams/`, wired in
`TheoryBlockView.tsx`.

## Illustration and completeness pass

Per lesson: read the theory; where a model, sequence, contrast or hierarchy is
explained without a picture, add a diagram block right after the text that
explains it, using only content the lesson already states. Fix clear factual
errors and broken cross-references in place. Do not touch exercise ids, keep
`keypoints` last, keep three to five examples. Report: diagrams added, fixes
made, content gaps found, glossary terms proposed for lessons without one.

## How the work is split (learner's limit: two agents)

- Main session: new diagram kinds, the new module, glossary, registry, README.
- Agent A: pass over module files 01–10. Agent B: pass over module files 11–19.
- Agents edit only their own module files and hand back glossary proposals, so
  no two parties write to the same file.

## Verification

`npm run typecheck`, `npm run lint`, `npm run build`, plus the structural audit
script (lesson standard, unique ids, glossary links) over all 66 lessons.
No browser is launched (learner's standing rule).

## Left to the builder

Exact visual treatment of the three new diagrams, which lessons get an extra
diagram, wording of all German content.
