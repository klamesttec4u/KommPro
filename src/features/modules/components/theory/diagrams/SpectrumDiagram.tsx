import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import type { TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type SpectrumBlock = Extract<TheoryBlock, { kind: 'spectrum' }>

const poleClasses = 'text-sm font-bold text-ink dark:text-slate-100'

/**
 * Zones between two poles. Wide screens show a horizontal scale with the zones
 * hanging below it; on phones the zones stack and the poles sit above and below.
 */
export function SpectrumDiagram({ block }: { block: SpectrumBlock }) {
  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <p className={cn(poleClasses, 'mb-2 sm:hidden')}>
        <span aria-hidden="true">↑ </span>
        {block.lowPole}
      </p>
      <div className={cn(poleClasses, 'hidden justify-between gap-6 sm:flex')}>
        <span>
          <span aria-hidden="true">← </span>
          {block.lowPole}
        </span>
        <span className="text-right">
          {block.highPole}
          <span aria-hidden="true"> →</span>
        </span>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 hidden h-1.5 rounded-full bg-slate-300 sm:block dark:bg-slate-600"
      />
      <ol
        style={{ '--zones': block.zones.length } as CSSProperties}
        className="grid gap-2 sm:grid-cols-[repeat(var(--zones),minmax(0,1fr))]"
      >
        {block.zones.map((zone, index) => (
          <li
            key={index}
            // The tick joins the zone to the scale above it
            className="relative sm:pt-3 sm:before:absolute sm:before:top-0 sm:before:left-1/2 sm:before:h-3 sm:before:w-0.5 sm:before:bg-slate-300 dark:sm:before:bg-slate-600"
          >
            <div
              className={cn(
                'h-full rounded-lg border p-3 sm:p-4',
                zone.highlight
                  ? 'border-2 border-brand-600 bg-brand-50 dark:border-brand-400 dark:bg-brand-950/60'
                  : 'border-slate-200 dark:border-slate-700',
              )}
            >
              <h3 className="leading-snug font-bold wrap-break-word hyphens-auto">{zone.label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-[0.9375rem] dark:text-slate-300">
                {zone.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className={cn(poleClasses, 'mt-2 sm:hidden')}>
        <span aria-hidden="true">↓ </span>
        {block.highPole}
      </p>
    </DiagramFrame>
  )
}
