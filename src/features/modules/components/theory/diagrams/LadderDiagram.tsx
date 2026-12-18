import { useId, useState } from 'react'

import { ChevronDownIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'
import type { LadderGroup, TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type LadderBlock = Extract<TheoryBlock, { kind: 'ladder' }>

const toneClasses: Record<NonNullable<LadderGroup['tone']>, string> = {
  strong: 'bg-brand-100 dark:bg-brand-900/60',
  soft: 'bg-brand-50 dark:bg-brand-950/60',
  muted: 'bg-slate-100 dark:bg-slate-800/70',
}

/**
 * Levels of a scale, highest on top. Each level with a detail is a disclosure:
 * selecting it opens the detail below it, one at a time. Print shows them all.
 */
export function LadderDiagram({ block }: { block: LadderBlock }) {
  const baseId = useId()
  const levels = block.groups.flatMap((group) => group.levels)
  const [openIndex, setOpenIndex] = useState(() =>
    levels.findIndex((level) => level.highlight && level.detail),
  )
  const hasDetails = levels.some((level) => level.detail)
  // Running index of the first level of each group
  const groupOffsets = block.groups.map((_, groupIndex) =>
    block.groups.slice(0, groupIndex).reduce((sum, group) => sum + group.levels.length, 0),
  )

  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      {hasDetails && (
        <p className="mb-4 text-sm text-slate-500 dark:text-slate-400 print:hidden">
          Wähle eine Zeile, um zu sehen, wie sie sich im Projekt zeigt.
        </p>
      )}
      <div className="space-y-5">
        {block.groups.map((group, groupIndex) => {
          const offset = groupOffsets[groupIndex] ?? 0
          const tone = toneClasses[group.tone ?? 'soft']
          return (
            <section key={groupIndex}>
              <h3 className="text-sm font-bold text-brand-800 dark:text-brand-200">
                {group.label}
              </h3>
              <ol className="mt-1.5 space-y-1.5">
                {group.levels.map((level, levelIndex) => {
                  const index = offset + levelIndex
                  const isOpen = index === openIndex
                  const detailId = `${baseId}-detail-${index}`
                  const row = (
                    <>
                      {level.value && (
                        <span className="w-16 shrink-0 text-sm font-bold text-brand-800 tabular-nums dark:text-brand-200">
                          {level.value}
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="font-bold">{level.label}</span>
                        <span className="block text-sm leading-snug text-slate-700 sm:ml-2 sm:inline dark:text-slate-300">
                          {level.text}
                        </span>
                      </span>
                    </>
                  )
                  return (
                    <li
                      key={levelIndex}
                      className={cn(
                        'rounded-md',
                        tone,
                        level.highlight &&
                          'outline-2 -outline-offset-2 outline-brand-600 dark:outline-brand-400',
                      )}
                    >
                      {level.detail ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setOpenIndex(isOpen ? -1 : index)}
                            aria-expanded={isOpen}
                            aria-controls={detailId}
                            className="flex w-full cursor-pointer items-baseline gap-3 rounded-md px-3 py-2 text-left leading-snug outline-brand-500 hover:bg-brand-600/10 focus-visible:outline-2 dark:hover:bg-brand-300/10"
                          >
                            {row}
                            <ChevronDownIcon
                              className={cn(
                                'h-4 w-4 shrink-0 translate-y-0.5 text-slate-500 transition-transform dark:text-slate-400 print:hidden',
                                isOpen && 'rotate-180',
                              )}
                            />
                          </button>
                          <p
                            id={detailId}
                            className={cn(
                              'border-t border-black/10 px-3 py-2.5 text-[0.9375rem] leading-relaxed text-slate-800 dark:border-white/10 dark:text-slate-200',
                              level.value && 'sm:pl-22',
                              !isOpen && 'hidden print:block',
                            )}
                          >
                            {level.detail}
                          </p>
                        </>
                      ) : (
                        <div className="flex items-baseline gap-3 px-3 py-2 leading-snug">
                          {row}
                        </div>
                      )}
                    </li>
                  )
                })}
              </ol>
            </section>
          )
        })}
      </div>
    </DiagramFrame>
  )
}
