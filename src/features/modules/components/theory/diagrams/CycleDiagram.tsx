import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import type { TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type CycleBlock = Extract<TheoryBlock, { kind: 'cycle' }>

const DEFAULT_CENTER = 'Der Kreislauf beginnt von vorn'

const arrowClasses =
  'absolute items-center justify-center text-xl leading-none font-bold text-brand-600 dark:text-brand-400'

/** Arrow from a station to the next one in the wide layout, drawn in the gap beside or below it. */
const wideArrows = {
  right: { glyph: '→', position: 'top-0 bottom-0 left-full w-10' },
  down: { glyph: '↓', position: 'top-full right-0 left-0 h-8' },
  left: { glyph: '←', position: 'top-0 right-full bottom-0 w-10' },
  up: { glyph: '↑', position: 'right-0 bottom-full left-0 h-8' },
  upLeft: { glyph: '↖', position: 'right-full bottom-full h-8 w-10' },
} as const

/**
 * Wide layout: the first half of the stations runs left to right in the top
 * row, the rest runs back right to left in the bottom row, so the last station
 * ends below (or next to) the first one and the loop closes.
 */
function placeStation(index: number, total: number) {
  const columns = Math.ceil(total / 2)
  if (index < columns) {
    const isRowEnd = index === columns - 1
    return { row: 1, column: index + 1, arrow: isRowEnd ? wideArrows.down : wideArrows.right }
  }
  const column = columns - (index - columns)
  const isLast = index === total - 1
  // With an odd number of stations the last one sits in column two, diagonally below the first
  const closing = column === 1 ? wideArrows.up : wideArrows.upLeft
  return { row: 3, column, arrow: isLast ? closing : wideArrows.left }
}

/** Stations of a closed loop: a column with a return note on phones, a ring of two rows on wide screens. */
export function CycleDiagram({ block }: { block: CycleBlock }) {
  const total = block.steps.length

  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <div
        style={{ '--columns': Math.ceil(total / 2) } as CSSProperties}
        className="grid gap-y-8 sm:grid-cols-[repeat(var(--columns),minmax(0,1fr))] sm:gap-x-10"
      >
        <ol role="list" className="contents">
          {block.steps.map((step, index) => {
            const { row, column, arrow } = placeStation(index, total)
            return (
              <li
                key={index}
                style={{ '--column': column, '--row': row } as CSSProperties}
                className="relative flex gap-3 rounded-lg border border-slate-200 p-3 sm:col-start-(--column) sm:row-start-(--row) sm:p-4 dark:border-slate-700"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white tabular-nums dark:bg-brand-400 dark:text-brand-950">
                  {index + 1}
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="leading-snug font-bold wrap-break-word hyphens-auto">
                    {step.label}
                  </p>
                  {step.text && (
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.text}
                    </p>
                  )}
                </div>
                {/* Phones: every station points down, the last one at the return note */}
                <span
                  aria-hidden="true"
                  className={cn(arrowClasses, 'top-full right-0 left-0 flex h-8 sm:hidden')}
                >
                  ↓
                </span>
                <span
                  aria-hidden="true"
                  className={cn(arrowClasses, 'hidden sm:flex', arrow.position)}
                >
                  {arrow.glyph}
                </span>
              </li>
            )
          })}
        </ol>
        {/* Last in the column on phones, in the middle of the ring on wide screens */}
        <p className="justify-self-center rounded-full border border-brand-300 bg-brand-50 px-4 py-1.5 text-center text-sm font-semibold text-brand-800 sm:col-span-full sm:row-start-2 dark:border-brand-700 dark:bg-brand-950/60 dark:text-brand-200">
          <span aria-hidden="true">↻ </span>
          {block.center ?? DEFAULT_CENTER}
        </p>
      </div>
    </DiagramFrame>
  )
}
