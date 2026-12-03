import type { NegotiationParty, TheoryBlock } from '@/types/content'

import { DiagramFrame } from './DiagramFrame'

type ZopaBlock = Extract<TheoryBlock, { kind: 'zopa' }>

const numberFormat = new Intl.NumberFormat('de-DE')

/**
 * Both parties' ranges on one shared scale. Each bar runs from the walk-away
 * point (tick) to the goal (dot); the band between the two walk-away points is
 * the zone of possible agreement.
 */
export function ZopaDiagram({ block }: { block: ZopaBlock }) {
  const { min, max, unit } = block.scale
  const span = max - min || 1
  const toPercent = (value: number) => Math.min(100, Math.max(0, ((value - min) / span) * 100))
  const format = (value: number) => `${numberFormat.format(value)} ${unit}`

  // The party that wants a high value accepts everything above its walk-away
  // point, the other everything below: agreement is possible in between
  const [first, second] = block.parties
  const wantsHigh = first.goal >= first.walkAway ? first : second
  const wantsLow = wantsHigh === first ? second : first
  const zoneStart = wantsHigh.walkAway
  const zoneEnd = wantsLow.walkAway
  const hasZone = zoneStart <= zoneEnd

  return (
    <DiagramFrame title={block.title} caption={block.caption}>
      {/* Names on the left, both bars on one shared scale on the right */}
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4">
        <div className="flex flex-col gap-6 py-3">
          {block.parties.map((party, index) => (
            <p key={index} className="h-5 text-[0.9375rem] leading-5 font-bold whitespace-nowrap">
              {party.label}
            </p>
          ))}
        </div>
        <div className="relative">
          {hasZone && (
            <div
              aria-hidden="true"
              style={{
                left: `${toPercent(zoneStart)}%`,
                width: `${toPercent(zoneEnd) - toPercent(zoneStart)}%`,
              }}
              className="absolute inset-y-0 border-x-2 border-dashed border-brand-600 bg-brand-100/70 dark:border-brand-400 dark:bg-brand-900/50"
            />
          )}
          <div className="relative flex flex-col gap-6 py-3">
            {block.parties.map((party, index) => (
              <PartyBar key={index} party={party} toPercent={toPercent} />
            ))}
          </div>
        </div>
        <div className="col-start-2 mt-1 flex justify-between text-xs text-slate-500 tabular-nums dark:text-slate-400">
          <span>{format(min)}</span>
          <span>{format(max)}</span>
        </div>
      </div>

      <ul className="mt-4 space-y-1 text-[0.9375rem] leading-snug">
        {block.parties.map((party, index) => (
          <li key={index}>
            <span className="font-bold">{party.label}:</span>{' '}
            <span className="tabular-nums">
              Ziel {format(party.goal)}, Schmerzgrenze {format(party.walkAway)}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-3 leading-snug font-bold">
        {hasZone ? (
          <span className="text-brand-800 dark:text-brand-200">
            Einigungsbereich (ZOPA): {numberFormat.format(zoneStart)} bis {format(zoneEnd)}
          </span>
        ) : (
          <span className="text-bad dark:text-red-300">
            Kein Einigungsbereich: Die Schmerzgrenzen liegen {format(zoneStart - zoneEnd)}{' '}
            auseinander.
          </span>
        )}
      </p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Punkt = Ziel, Strich = Schmerzgrenze.
      </p>
    </DiagramFrame>
  )
}

function PartyBar({
  party,
  toPercent,
}: {
  party: NegotiationParty
  toPercent: (value: number) => number
}) {
  const start = toPercent(Math.min(party.goal, party.walkAway))
  const end = toPercent(Math.max(party.goal, party.walkAway))

  return (
    <div className="relative h-5">
      <div className="absolute inset-x-0 top-2 h-1 rounded-full bg-slate-200 dark:bg-slate-700" />
      <div
        style={{ left: `${start}%`, width: `${end - start}%` }}
        className="absolute top-1.5 h-2 bg-brand-600 dark:bg-brand-400"
      />
      <span
        aria-hidden="true"
        style={{ left: `${toPercent(party.walkAway)}%` }}
        className="absolute top-0 h-5 w-1 -translate-x-1/2 rounded-sm bg-ink dark:bg-slate-100"
      />
      <span
        aria-hidden="true"
        style={{ left: `${toPercent(party.goal)}%` }}
        className="absolute top-0.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-brand-600 dark:border-slate-900 dark:bg-brand-400"
      />
    </div>
  )
}
