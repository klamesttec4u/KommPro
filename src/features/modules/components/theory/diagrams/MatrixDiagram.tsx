import { cn } from '@/lib/cn'
import type { MatrixCell, TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type MatrixBlock = Extract<TheoryBlock, { kind: 'matrix' }>

const axisTextClasses = 'text-xs text-slate-500 dark:text-slate-400'
const axisLabelClasses = 'text-sm font-bold text-ink dark:text-slate-100'

function Cell({ cell }: { cell: MatrixCell }) {
  return (
    <div
      className={cn(
        'rounded-lg border p-3 sm:p-4',
        cell.highlight
          ? 'border-2 border-brand-600 bg-brand-50 dark:border-brand-400 dark:bg-brand-950/60'
          : 'border-slate-200 dark:border-slate-700',
      )}
    >
      <h3 className="leading-snug font-bold">{cell.label}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-[0.9375rem] dark:text-slate-300">
        {cell.text}
      </p>
    </div>
  )
}

/** Four fields between two axes; the vertical axis reads bottom-up, the horizontal left to right. */
export function MatrixDiagram({ block }: { block: MatrixBlock }) {
  const { cells, xAxis, yAxis } = block

  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 gap-y-2">
        <div
          className={cn(
            'flex rotate-180 items-center justify-between [writing-mode:vertical-rl]',
            axisTextClasses,
          )}
        >
          <span>{yAxis.low}</span>
          <span className={axisLabelClasses}>{yAxis.label}</span>
          <span>{yAxis.high}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Cell cell={cells.topLeft} />
          <Cell cell={cells.topRight} />
          <Cell cell={cells.bottomLeft} />
          <Cell cell={cells.bottomRight} />
        </div>
        <div className={cn('col-start-2 flex items-center justify-between', axisTextClasses)}>
          <span>{xAxis.low}</span>
          <span className={axisLabelClasses}>{xAxis.label}</span>
          <span>{xAxis.high}</span>
        </div>
      </div>
    </DiagramFrame>
  )
}
