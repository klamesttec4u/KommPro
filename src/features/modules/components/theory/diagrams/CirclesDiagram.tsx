import { cn } from '@/lib/cn'
import type { CircleRing, TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type CirclesBlock = Extract<TheoryBlock, { kind: 'circles' }>

// By distance from the centre: the innermost ring is the strongest, it is the one to act in
const ringShades = [
  'border-brand-600 bg-brand-600 text-white dark:border-brand-500 dark:bg-brand-700',
  'border-brand-300 bg-brand-100 dark:border-brand-700 dark:bg-brand-900/70',
  'border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-950/60',
]

const chipShades = [
  'bg-white/15',
  'bg-white/70 dark:bg-slate-900/50',
  'bg-white dark:bg-slate-900/50',
]

function shadeIndex(depth: number): number {
  return Math.min(depth, ringShades.length - 1)
}

/** One ring with its label and entries on top and all rings further in nested below. */
function Ring({ rings, depth }: { rings: CircleRing[]; depth: number }) {
  const ring = rings[depth]
  if (!ring) return null

  return (
    <div
      className={cn(
        'rounded-[2rem] border-2 px-3 py-4 text-center sm:rounded-[3rem] sm:px-8 sm:py-5',
        ringShades[shadeIndex(depth)],
      )}
    >
      <h3 className="leading-snug font-bold wrap-break-word hyphens-auto">{ring.label}</h3>
      <ul className="mt-2 flex flex-wrap justify-center gap-1.5">
        {ring.items.map((item, index) => (
          <li
            key={index}
            className={cn(
              'rounded-full px-2.5 py-0.5 text-sm leading-relaxed',
              chipShades[shadeIndex(depth)],
            )}
          >
            {item}
          </li>
        ))}
      </ul>
      {depth > 0 && (
        <div className="mt-4">
          <Ring rings={rings} depth={depth - 1} />
        </div>
      )}
    </div>
  )
}

/** Nested rings seen from above: the outermost encloses all others, the innermost is highlighted. */
export function CirclesDiagram({ block }: { block: CirclesBlock }) {
  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <div className="mx-auto max-w-2xl">
        <Ring rings={block.rings} depth={block.rings.length - 1} />
      </div>
    </DiagramFrame>
  )
}
