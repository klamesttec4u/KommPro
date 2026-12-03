import { cn } from '@/lib/cn'
import type { TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type FlowBlock = Extract<TheoryBlock, { kind: 'flow' }>

/** Short sequences run left to right on wide screens; longer ones stay a vertical timeline. */
const MAX_HORIZONTAL_STEPS = 4

/** Steps in order, joined by a line: a timeline on phones, a chain on wide screens. */
export function FlowDiagram({ block }: { block: FlowBlock }) {
  const isHorizontal = block.steps.length <= MAX_HORIZONTAL_STEPS

  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <ol
        className={cn(
          'grid gap-y-5',
          isHorizontal && 'sm:auto-cols-fr sm:grid-flow-col sm:gap-y-0',
        )}
      >
        {block.steps.map((step, index) => {
          const isLast = index === block.steps.length - 1
          return (
            <li
              key={index}
              className={cn('relative flex gap-4', isHorizontal && 'sm:flex-col sm:gap-3 sm:pr-4')}
            >
              {/* Line from this marker to the next one */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-9 -bottom-5 left-[calc(1.125rem-1px)] w-0.5 bg-brand-200 dark:bg-brand-800',
                    isHorizontal &&
                      'sm:top-[calc(1.125rem-1px)] sm:right-0 sm:bottom-auto sm:left-9 sm:h-0.5 sm:w-auto',
                  )}
                />
              )}
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white tabular-nums dark:bg-brand-400 dark:text-brand-950">
                {step.marker ?? index + 1}
              </span>
              <div className={cn('min-w-0 pt-1.5', isHorizontal && 'sm:pt-0')}>
                <p className="leading-snug font-bold">{step.label}</p>
                {step.text && (
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.text}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </DiagramFrame>
  )
}
