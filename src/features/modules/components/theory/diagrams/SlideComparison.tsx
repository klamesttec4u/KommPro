import { CheckIcon, XIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'
import type { SlideMock, TheoryBlock } from '@/types/content'

type SlidesBlock = Extract<TheoryBlock, { kind: 'slides' }>

// Deliberately loud: only used to show the "every bar its own colour" mistake
const rainbowColors = ['#e11d48', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#14b8a6']

/** Horizontal bars with the value at the end; one bar can carry the emphasis. */
function SlideBars({ slide }: { slide: SlideMock }) {
  const bars = slide.bars ?? []
  const maxValue = Math.max(...bars.map((bar) => bar.value), 1)

  return (
    <div className="mt-[5%] flex flex-1 flex-col justify-center gap-[5%]">
      {bars.map((bar, index) => (
        <div
          key={index}
          className="grid grid-cols-[30%_minmax(0,1fr)] items-center gap-2 text-[0.625rem] leading-none"
        >
          <span className={cn('truncate', bar.highlight && 'font-bold')}>{bar.label}</span>
          <span className="flex items-center gap-1.5">
            <span
              style={{
                width: `${(bar.value / maxValue) * 80}%`,
                backgroundColor: slide.rainbow
                  ? rainbowColors[index % rainbowColors.length]
                  : undefined,
              }}
              className={cn(
                'h-2.5 rounded-r-[4px]',
                !slide.rainbow && (bar.highlight ? 'bg-brand-600' : 'bg-slate-300'),
              )}
            />
            <span className={cn('tabular-nums', bar.highlight ? 'font-bold' : 'text-slate-500')}>
              {bar.value}
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}

/**
 * One slide as a small 16:9 mock-up. It stays a white slide in dark mode too,
 * and content that does not fit is cut off: an overloaded slide should look it.
 */
function SlideFigure({ tone, slide }: { tone: 'good' | 'bad'; slide: SlideMock }) {
  const isGood = tone === 'good'

  return (
    <figure>
      <figcaption
        className={cn(
          'mb-2 flex items-center gap-1.5 text-sm font-semibold',
          isGood ? 'text-good dark:text-emerald-300' : 'text-bad dark:text-red-300',
        )}
      >
        {isGood ? <CheckIcon className="h-4 w-4" /> : <XIcon className="h-4 w-4" />}
        {isGood ? 'So besser' : 'So nicht'}
      </figcaption>
      <div
        className={cn(
          'relative flex aspect-video flex-col overflow-hidden rounded-md border-2 bg-white p-[5%] text-ink shadow-[0_1px_3px_rgb(22_33_58/0.12)]',
          isGood ? 'border-good/50' : 'border-bad/50',
        )}
      >
        <p className="text-[0.8125rem] leading-tight font-bold">{slide.title}</p>

        {slide.bullets && (
          <ul className="mt-[4%] space-y-[0.2em] text-[0.5625rem] leading-snug">
            {slide.bullets.map((bullet, index) => (
              <li key={index} className="flex gap-1.5">
                <span aria-hidden="true">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {slide.bigNumber && (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-4xl leading-none font-bold text-brand-700 tabular-nums">
              {slide.bigNumber.value}
            </p>
            <p className="mt-2 max-w-[80%] text-[0.6875rem] leading-snug">
              {slide.bigNumber.label}
            </p>
          </div>
        )}

        {slide.bars && <SlideBars slide={slide} />}

        {slide.footer && (
          <p className="mt-auto pt-[3%] text-[0.5rem] leading-tight text-slate-500">
            {slide.footer}
          </p>
        )}
      </div>
    </figure>
  )
}

/** The same slide before and after, side by side on wide screens. */
export function SlideComparison({ block }: { block: SlidesBlock }) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">{block.title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <SlideFigure tone="bad" slide={block.bad} />
        <SlideFigure tone="good" slide={block.good} />
      </div>
      {block.note && (
        <p className="mt-3 max-w-[68ch] leading-relaxed text-slate-600 dark:text-slate-400">
          {block.note}
        </p>
      )}
    </section>
  )
}
