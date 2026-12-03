import type { Lesson } from '@/types/content'

// Study reading is slower than skimming
const WORDS_PER_MINUTE = 150

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

/**
 * All learner-visible strings of a content block, whatever its shape. Walking
 * the data keeps the estimate correct when new block kinds are added.
 */
function collectText(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectText)
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entry]) =>
      // The discriminator is not content
      key === 'kind' ? [] : collectText(entry),
    )
  }
  return []
}

/** Estimated reading time of a lesson's theory part in whole minutes (at least 1). */
export function lessonReadingMinutes(lesson: Lesson): number {
  const words = countWords(collectText(lesson.theory).join(' '))
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}
