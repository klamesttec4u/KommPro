import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import type { TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type StairsBlock = Extract<TheoryBlock, { kind: 'stairs' }>

/** How far the last step is shifted to the right on wide screens, in percent of the width. */
const MAX_INDENT_PERCENT = 40

// Each group one shade darker: the deeper the stairs go, the heavier the stage
const groupShades = [
  'bg-brand-50 dark:bg-brand-950/70',
  'bg-brand-100 dark:bg-brand-900/70',
  'bg-brand-200 dark:bg-brand-800/70',
]

const indentClasses =
  'ml-[calc(var(--step-index)*var(--step-indent)/2)] sm:ml-[calc(var(--step-index)*var(--step-indent))]'

/** Numbered stages that step down and to the right, group by group. */
export function StairsDiagram({ block }: { block: StairsBlock }) {
  const totalSteps = block.groups.reduce((sum, group) => sum + group.steps.length, 0)
  const indent = totalSteps > 1 ? Math.min(5, MAX_INDENT_PERCENT / (totalSteps - 1)) : 0
  // Running number of the first step of each group
  const groupOffsets = block.groups.map((_, groupIndex) =>
    block.groups.slice(0, groupIndex).reduce((sum, group) => sum + group.steps.length, 0),
  )

  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <div style={{ '--step-indent': `${indent}%` } as CSSProperties} className="space-y-4">
        {block.groups.map((group, groupIndex) => {
          const offset = groupOffsets[groupIndex] ?? 0
          return (
            <section key={groupIndex}>
              <h3
                style={{ '--step-index': offset } as CSSProperties}
                className={cn(
                  'text-sm font-bold text-brand-800 dark:text-brand-200',
                  indentClasses,
                )}
              >
                {group.label}
              </h3>
              <ol start={offset + 1} className="mt-1.5 space-y-1.5">
                {group.steps.map((step, stepIndex) => (
                  <li
                    key={stepIndex}
                    style={{ '--step-index': offset + stepIndex } as CSSProperties}
                    className={cn(
                      'flex items-center gap-3 rounded-md px-3 py-2 leading-snug',
                      groupShades[Math.min(groupIndex, groupShades.length - 1)],
                      indentClasses,
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="w-5 shrink-0 text-right text-sm font-bold text-brand-800 tabular-nums dark:text-brand-200"
                    >
                      {offset + stepIndex + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )
        })}
      </div>
    </DiagramFrame>
  )
}
