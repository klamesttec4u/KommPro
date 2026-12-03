import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import type { TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type PyramidBlock = Extract<TheoryBlock, { kind: 'pyramid' }>

const DEFAULT_LEVELS: [string, string, string] = ['Kernaussage', 'Argumente', 'Belege']

const levelNameClasses = 'text-sm text-slate-600 dark:text-slate-400'
const lineColor = 'bg-brand-300 dark:bg-brand-700'
const beforeLine = 'sm:before:bg-brand-300 dark:sm:before:bg-brand-700'
const afterLine = 'sm:after:bg-brand-300 dark:sm:after:bg-brand-700'

/**
 * The core message on top, its arguments below, each argument's evidence under
 * it. From sm upward this is a three-row grid with the level names in a gutter
 * column; every branch dissolves into the grid (display: contents) so its box
 * and its evidence land in the same column of rows two and three. On phones the
 * branches simply stack, each with its evidence indented below.
 */
export function PyramidDiagram({ block }: { block: PyramidBlock }) {
  const [topName, branchesName, pointsName] = block.levels ?? DEFAULT_LEVELS
  const lastIndex = block.branches.length - 1

  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      <div
        style={{ '--branches': block.branches.length } as CSSProperties}
        className="sm:grid sm:grid-cols-[5.5rem_repeat(var(--branches),minmax(0,1fr))] sm:gap-x-3"
      >
        <p className={cn(levelNameClasses, 'mb-1.5 sm:col-start-1 sm:row-start-1 sm:mb-0 sm:pt-4')}>
          {topName}
        </p>
        <div className="relative sm:col-start-2 sm:-col-end-1 sm:row-start-1 sm:pb-5">
          <p className="rounded-lg bg-brand-700 px-5 py-4 text-center leading-snug font-bold text-balance text-white sm:mx-auto sm:max-w-md dark:bg-brand-800">
            {block.top}
          </p>
          {/* Stem from the core message down to the bar that joins the arguments */}
          <span
            aria-hidden="true"
            className={cn('absolute bottom-0 left-1/2 hidden h-5 w-0.5 sm:block', lineColor)}
          />
        </div>

        <p
          className={cn(
            levelNameClasses,
            'mt-5 mb-1.5 sm:col-start-1 sm:row-start-2 sm:mt-0 sm:mb-0 sm:pt-9',
          )}
        >
          <span className="sm:hidden">
            {branchesName} und {pointsName}
          </span>
          <span className="hidden sm:inline">{branchesName}</span>
        </p>
        <p
          className={cn(levelNameClasses, 'hidden sm:col-start-1 sm:row-start-3 sm:block sm:pt-3')}
        >
          {pointsName}
        </p>

        {block.branches.map((branch, index) => (
          <div
            key={index}
            style={{ '--column': index + 2 } as CSSProperties}
            className="not-first:mt-3 sm:contents"
          >
            <div
              className={cn(
                'relative sm:col-start-(--column) sm:row-start-2 sm:pt-5',
                // Drop line into this argument
                'sm:before:absolute sm:before:top-0 sm:before:left-1/2 sm:before:h-5 sm:before:w-0.5',
                beforeLine,
                // Its share of the horizontal bar; reaches across the column gap to the next branch
                'sm:after:absolute sm:after:top-0 sm:after:h-0.5',
                afterLine,
                index === 0 ? 'sm:after:left-1/2' : 'sm:after:left-0',
                index === lastIndex ? 'sm:after:right-1/2' : 'sm:after:-right-3',
              )}
            >
              <p className="h-full rounded-lg border-2 border-brand-600 px-3 py-2.5 leading-snug font-bold sm:text-center dark:border-brand-400">
                {branch.label}
              </p>
            </div>
            <ul className="mt-2 ml-4 space-y-1.5 border-l-2 border-brand-200 pl-3 sm:col-start-(--column) sm:row-start-3 sm:mt-3 sm:ml-0 sm:border-l-0 sm:pl-0 dark:border-brand-800">
              {branch.points.map((point, pointIndex) => (
                <li
                  key={pointIndex}
                  className="flex gap-2 text-[0.9375rem] leading-snug text-slate-700 dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600 dark:bg-brand-400"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </DiagramFrame>
  )
}
