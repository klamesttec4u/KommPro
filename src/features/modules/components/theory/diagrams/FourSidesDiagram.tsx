import { cn } from '@/lib/cn'
import type { MessageSide, TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type FourSidesBlock = Extract<TheoryBlock, { kind: 'fourSides' }>

interface SideDefinition {
  side: MessageSide
  label: string
  question: string
  /**
   * Grid cell from sm upward, plus the thick edge facing the sentence: the four
   * edges together draw the square around it. On phones the sides stack and the
   * edge moves to the left.
   */
  placement: string
}

// In the order the model is taught; the placement follows Schulz von Thun's own
// drawing: fact on top, self-disclosure left, relationship below, appeal right
const sideDefinitions: SideDefinition[] = [
  {
    side: 'fact',
    label: 'Sachinhalt',
    question: 'Worüber informiere ich?',
    placement: 'sm:col-start-2 sm:row-start-1 sm:border-b-4 sm:pb-4 sm:text-center',
  },
  {
    side: 'self',
    label: 'Selbstkundgabe',
    question: 'Was gebe ich von mir preis?',
    placement: 'sm:col-start-1 sm:row-start-2 sm:self-stretch sm:border-r-4 sm:pr-4',
  },
  {
    side: 'relationship',
    label: 'Beziehung',
    question: 'Was halte ich von dir, wie stehen wir zueinander?',
    placement: 'sm:col-start-2 sm:row-start-3 sm:border-t-4 sm:pt-4 sm:text-center',
  },
  {
    side: 'appeal',
    label: 'Appell',
    question: 'Was will ich bei dir erreichen?',
    placement: 'sm:col-start-3 sm:row-start-2 sm:self-stretch sm:border-l-4 sm:pl-4',
  },
]

/** One sentence in the middle, its four simultaneous messages on the four sides. */
export function FourSidesDiagram({ block }: { block: FourSidesBlock }) {
  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <div className="grid gap-4 sm:grid-cols-[1fr_minmax(0,1.25fr)_1fr] sm:gap-3">
        <div className="flex flex-col justify-center rounded-lg bg-brand-50 px-5 py-6 text-center sm:col-start-2 sm:row-start-2 dark:bg-brand-950/60">
          {block.speaker && (
            <p className="text-sm text-slate-600 dark:text-slate-400">{block.speaker}</p>
          )}
          <p className="mt-1 font-serif text-xl leading-snug text-balance text-ink dark:text-slate-100">
            „{block.message}“
          </p>
        </div>

        {sideDefinitions.map(({ side, label, question, placement }) => (
          <div
            key={side}
            className={cn(
              'flex flex-col justify-center border-l-4 border-brand-600 pl-4 sm:border-l-0 sm:pl-0 dark:border-brand-400',
              placement,
            )}
          >
            <h3 className="font-bold text-brand-800 dark:text-brand-200">{label}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{question}</p>
            <p className="mt-1.5 font-serif leading-normal text-ink dark:text-slate-100">
              {block.sides[side]}
            </p>
          </div>
        ))}
      </div>
    </DiagramFrame>
  )
}
