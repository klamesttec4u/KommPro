import type { Lesson, Module, ModuleCategory } from '@/types/content'

import { communicationBasics } from './01-communication-basics'
import { listeningQuestioning } from './02-listening-questioning'
import { feedbackConversations } from './03-feedback-conversations'
import { writtenCommunication } from './04-written-communication'
import { meetingsModeration } from './05-meetings-moderation'
import { conflictCommunication } from './06-conflict-communication'
import { negotiation } from './07-negotiation'
import { presentationStructure } from './08-presentation-structure'
import { storytelling } from './09-storytelling'
import { rhetoricLanguage } from './10-rhetoric-language'
import { bodyLanguage } from './11-body-language'
import { slideDesign } from './12-slide-design'
import { consultantQualification } from './13-consultant-qualification'
import { communicationPitfalls } from './14-communication-pitfalls'
import { speechDelivery } from './15-speech-delivery'
import { salesPsychology } from './16-sales-psychology'
import { interviewMindset } from './17-interview-mindset'
import { salaryNegotiation } from './18-salary-negotiation'
import { workshopExperience } from './19-workshop-experience'
import { everydayMindset } from './20-everyday-mindset'
import { presentationMindset } from './21-presentation-mindset'
import { mindsetModels } from './22-mindset-models'
import { successPrinciples } from './23-success-principles'
import { hillPrinciples } from './24-hill-principles'

/** All learning modules in display order. */
export const modules: Module[] = [
  mindsetModels,
  successPrinciples,
  hillPrinciples,
  communicationBasics,
  listeningQuestioning,
  feedbackConversations,
  writtenCommunication,
  meetingsModeration,
  conflictCommunication,
  negotiation,
  salaryNegotiation,
  everydayMindset,
  presentationStructure,
  storytelling,
  rhetoricLanguage,
  speechDelivery,
  bodyLanguage,
  slideDesign,
  presentationMindset,
  consultantQualification,
  workshopExperience,
  salesPsychology,
  communicationPitfalls,
  interviewMindset,
]

export function findModule(moduleId: string | undefined): Module | undefined {
  return modules.find((module) => module.id === moduleId)
}

export function findLesson(module: Module, lessonId: string | undefined): Lesson | undefined {
  return module.lessons.find((lesson) => lesson.id === lessonId)
}

export interface LessonRef {
  module: Module
  lesson: Lesson
}

/** All lessons across all modules, flattened in catalog order. */
const lessonSequence: LessonRef[] = modules.flatMap((module) =>
  module.lessons.map((lesson) => ({ module, lesson })),
)

/**
 * The lesson after the given one in reading order, continuing into the
 * next module when the current one ends. Undefined on the very last lesson.
 */
export function findNextLesson(lessonId: string): LessonRef | undefined {
  const index = lessonSequence.findIndex((ref) => ref.lesson.id === lessonId)
  return index === -1 ? undefined : lessonSequence[index + 1]
}

/** Resolves a lesson id to its lesson and owning module, e.g. for glossary links. */
export function findLessonRef(lessonId: string): LessonRef | undefined {
  return lessonSequence.find((ref) => ref.lesson.id === lessonId)
}

/** The lesson before the given one in reading order. */
export function findPreviousLesson(lessonId: string): LessonRef | undefined {
  const index = lessonSequence.findIndex((ref) => ref.lesson.id === lessonId)
  return index <= 0 ? undefined : lessonSequence[index - 1]
}

export interface Track {
  category: ModuleCategory
  label: string
}

/** The four learning tracks in display order. */
export const tracks: Track[] = [
  { category: 'mindset', label: 'Mindset' },
  { category: 'communication', label: 'Kommunikation' },
  { category: 'presentation', label: 'Präsentation' },
  { category: 'consulting', label: 'IT Consulting' },
]

export function trackLabel(category: ModuleCategory): string {
  return tracks.find((track) => track.category === category)?.label ?? ''
}

export function modulesInTrack(category: ModuleCategory): Module[] {
  return modules.filter((module) => module.category === category)
}
