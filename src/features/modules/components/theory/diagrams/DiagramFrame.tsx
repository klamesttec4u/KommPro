import { useId, type ReactNode } from 'react'

interface DiagramFrameProps {
  title: string
  caption?: string
  children: ReactNode
}

/** Shared card around every diagram: title on top, the drawing, an optional caption below. */
export function DiagramFrame({ title, caption, children }: DiagramFrameProps) {
  const titleId = useId()

  return (
    <figure
      aria-labelledby={titleId}
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 id={titleId} className="text-lg font-bold">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
      {caption && (
        <figcaption className="mt-5 max-w-[68ch] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
