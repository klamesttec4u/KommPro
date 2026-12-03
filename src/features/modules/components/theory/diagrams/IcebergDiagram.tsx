import { cn } from '@/lib/cn'
import type { IcebergPart, TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type IcebergBlock = Extract<TheoryBlock, { kind: 'iceberg' }>

function PartText({ part, className }: { part: IcebergPart; className?: string }) {
  return (
    <div className={cn('py-4 pr-4 sm:py-5 sm:pr-5', className)}>
      <h3 className="font-bold text-brand-800 dark:text-brand-200">{part.label}</h3>
      <ul className="mt-2 space-y-1.5">
        {part.items.map((item, index) => (
          <li key={index} className="flex gap-2.5 text-[0.9375rem] leading-relaxed">
            <span
              aria-hidden="true"
              className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600 dark:bg-brand-400"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * The iceberg on the left, its two levels explained on the right. Tip and body
 * are separate drawings that meet at the waterline: both stretch to the same
 * column width, so the tip's base (28..72) sits exactly on the body's top edge.
 */
export function IcebergDiagram({ block }: { block: IcebergBlock }) {
  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] overflow-hidden rounded-lg border border-slate-200 sm:grid-cols-[9rem_minmax(0,1fr)] dark:border-slate-700">
        <div className="flex items-end px-2 sm:px-4">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="h-14 w-full sm:h-20"
          >
            <polygon
              points="46,2 60,40 72,100 28,100 38,50"
              vectorEffect="non-scaling-stroke"
              strokeWidth="2"
              className="fill-brand-100 stroke-brand-600 dark:fill-brand-900 dark:stroke-brand-400"
            />
          </svg>
        </div>
        <PartText part={block.above} />

        {/* The top border of this row is the waterline */}
        <div className="relative min-h-36 border-t-2 border-brand-600 bg-brand-50 dark:border-brand-400 dark:bg-brand-950/60">
          <div className="absolute inset-x-2 top-0 bottom-3 sm:inset-x-4">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="h-full w-full"
            >
              <polygon
                points="28,0 72,0 90,22 97,52 82,84 56,100 34,93 12,72 3,40 16,14"
                className="fill-brand-600 dark:fill-brand-500"
              />
            </svg>
          </div>
        </div>
        <PartText
          part={block.below}
          className="border-t-2 border-brand-600 bg-brand-50 dark:border-brand-400 dark:bg-brand-950/60"
        />
      </div>
    </DiagramFrame>
  )
}
