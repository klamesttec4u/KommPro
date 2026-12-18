/** Domain types for all learning content. Content strings are German; code stays English. */

export type ModuleCategory = 'mindset' | 'communication' | 'presentation' | 'consulting'

export interface Module {
  /** URL-safe slug, e.g. "communication-basics" */
  id: string
  title: string
  description: string
  category: ModuleCategory
  lessons: Lesson[]
}

export interface Lesson {
  /** Globally unique slug, e.g. "sender-receiver" */
  id: string
  title: string
  theory: TheoryBlock[]
  exercises: Exercise[]
}

export type TheoryBlock =
  | { kind: 'text'; heading?: string; body: string }
  /** Highlighted key takeaways box */
  | { kind: 'keypoints'; title: string; points: string[] }
  /** Good/bad side-by-side example */
  | {
      kind: 'example'
      title: string
      good?: string
      bad?: string
      /** Why the better version works, shown below the wording */
      note?: string
    }
  | { kind: 'table'; headers: string[]; rows: string[][] }
  /** Ready-to-use wording, each tied to the situation it fits */
  | { kind: 'phrases'; title: string; items: PhraseItem[] }
  /** Schulz von Thun's message square: one sentence read on its four sides */
  | {
      kind: 'fourSides'
      title: string
      /** Who says the sentence and where, e.g. "Sandra, Projektleiterin, im Daily" */
      speaker?: string
      /** The spoken sentence, without quotation marks */
      message: string
      sides: Record<MessageSide, string>
      caption?: string
    }
  /** A sequence of steps in reading order, e.g. the phases of a conversation */
  | { kind: 'flow'; title: string; steps: FlowStep[]; caption?: string }
  /** Iceberg: the small visible part above the waterline, the large hidden part below */
  | { kind: 'iceberg'; title: string; above: IcebergPart; below: IcebergPart; caption?: string }
  /** Pyramid principle: one core message, its supporting arguments, their evidence */
  | {
      kind: 'pyramid'
      title: string
      /** The core message at the top */
      top: string
      /** Two to four supporting arguments, each with its evidence */
      branches: { label: string; points: string[] }[]
      /** Names of the three levels; defaults to Kernaussage, Argumente, Belege */
      levels?: [string, string, string]
      caption?: string
    }
  /** Negotiation range: both parties' goal and walk-away point on one scale */
  | {
      kind: 'zopa'
      title: string
      /** Ends of the drawn scale; must enclose all four values */
      scale: { min: number; max: number; unit: string }
      /** Exactly two parties; one wants a high value, the other a low one */
      parties: [NegotiationParty, NegotiationParty]
      caption?: string
    }
  /** Two axes, four fields, e.g. importance against urgency */
  | {
      kind: 'matrix'
      title: string
      xAxis: MatrixAxis
      yAxis: MatrixAxis
      cells: {
        /** y high, x low */
        topLeft: MatrixCell
        /** y high, x high */
        topRight: MatrixCell
        /** y low, x low */
        bottomLeft: MatrixCell
        /** y low, x high */
        bottomRight: MatrixCell
      }
      caption?: string
    }
  /** Descending staircase of stages in named groups, e.g. escalation levels */
  | {
      kind: 'stairs'
      title: string
      groups: { label: string; steps: string[] }[]
      caption?: string
    }
  /** The same slide before and after, drawn as two small slide mock-ups */
  | { kind: 'slides'; title: string; bad: SlideMock; good: SlideMock; note?: string }
  /** A closed loop of three to six stations, e.g. thought, feeling, behaviour, result */
  | {
      kind: 'cycle'
      title: string
      steps: CycleStep[]
      /** What the loop produces or reinforces, shown in its middle */
      center?: string
      caption?: string
    }
  /** Two or three nested rings, listed from the innermost outwards */
  | { kind: 'circles'; title: string; rings: CircleRing[]; caption?: string }
  /** A scale between two poles with three to five zones, in order from the low pole */
  | {
      kind: 'spectrum'
      title: string
      /** Name of the left end, e.g. "passiv" */
      lowPole: string
      /** Name of the right end, e.g. "aggressiv" */
      highPole: string
      zones: SpectrumZone[]
      caption?: string
    }
  /**
   * Levels stacked from the highest down, in named groups, e.g. stages of a
   * scale; also used for a numbered catalogue sorted into themes.
   * Interactive: selecting a level opens its detail.
   */
  | { kind: 'ladder'; title: string; groups: LadderGroup[]; caption?: string }

export interface FlowStep {
  /** Shown in the circle instead of the running number, e.g. "S" for a STAR step */
  marker?: string
  label: string
  text?: string
}

export interface CycleStep {
  label: string
  text?: string
}

export interface CircleRing {
  /** Name of the ring, e.g. "Einflussbereich" */
  label: string
  /** Two to five short entries; keep them brief, they are drawn as chips */
  items: string[]
}

export interface SpectrumZone {
  label: string
  text: string
  /** Marks the zone the lesson recommends */
  highlight?: boolean
}

export interface LadderGroup {
  /** Name of the band, e.g. "Unter 200 – kostet Kraft" */
  label: string
  /** How heavily the band is shaded; defaults to "soft" */
  tone?: 'strong' | 'soft' | 'muted'
  /** Listed from the highest level of the band down */
  levels: LadderLevel[]
}

export interface LadderLevel {
  /** Shown in front of the name, e.g. a scale value like "200" or a stage number */
  value?: string
  /** Name of the level, e.g. "Mut" */
  label: string
  /** One short line that is always visible */
  text: string
  /** Shown when the learner selects the level, e.g. how it sounds at work */
  detail?: string
  /** Marks the level the lesson focuses on; its detail is open at the start */
  highlight?: boolean
}

export interface IcebergPart {
  /** Name of the level, e.g. "Sachebene – sichtbar" */
  label: string
  items: string[]
}

export interface NegotiationParty {
  /** e.g. "Du (Anbieter)" */
  label: string
  /** What this party hopes to reach */
  goal: number
  /** The point beyond which this party walks away */
  walkAway: number
}

export interface MatrixAxis {
  /** What the axis measures, e.g. "Einfluss" */
  label: string
  low: string
  high: string
}

export interface MatrixCell {
  label: string
  text: string
  /** Marks the field the lesson recommends or focuses on */
  highlight?: boolean
}

/** Content of one slide mock-up; use title plus one of bullets, bigNumber or bars */
export interface SlideMock {
  title: string
  bullets?: string[]
  bigNumber?: { value: string; label: string }
  bars?: { label: string; value: number; highlight?: boolean }[]
  /** Paints every bar in a different colour, to show the mistake */
  rainbow?: boolean
  /** Small print at the bottom, e.g. a source line */
  footer?: string
}

export interface PhraseItem {
  /** When to use it, e.g. "Du bist unsicher, wie etwas gemeint ist" */
  situation: string
  /** The wording itself, without quotation marks */
  phrase: string
}

export type MessageSide = 'fact' | 'self' | 'relationship' | 'appeal'

export interface QuizOption {
  text: string
  correct: boolean
  /** Shown after answering, explains why this option is right/wrong */
  explanation: string
}

export type ChoiceQuality = 'best' | 'ok' | 'bad'

export interface ScenarioChoice {
  text: string
  quality: ChoiceQuality
  feedback: string
}

export type Exercise =
  | {
      kind: 'quiz'
      /** Globally unique, convention: "<lessonId>-q<n>" */
      id: string
      question: string
      options: QuizOption[]
    }
  | {
      kind: 'scenario'
      id: string
      situation: string
      choices: ScenarioChoice[]
    }
  | {
      kind: 'freetext'
      id: string
      task: string
      placeholder: string
      sampleSolution: string
      /** Self-assessment criteria the learner checks off */
      checklist: string[]
    }

export type ExerciseKind = Exercise['kind']

/** One recruiter question for the interview trainer drill. */
export interface InterviewQuestion {
  id: string
  /** Approximate minute in the reference call, for orientation (omitted for generic sets) */
  minute?: number
  /** Who asks, e.g. "Projektleitung" or "Architekt" */
  interviewer: string
  question: string
  /** Probing follow-up the interviewer fires right after the answer; has no model answer */
  followUp?: string
  idealAnswer: string
  /** Self-assessment criteria shown after answering */
  checklist: string[]
}

/** A selectable question set for the interview trainer. */
export interface InterviewQuestionSet {
  id: string
  title: string
  description: string
  questions: InterviewQuestion[]
}

/** One glossary term with its definition and the lesson that teaches it. */
export interface GlossaryEntry {
  term: string
  definition: string
  /** Lesson where the concept is covered; resolved to a deep link if present. */
  lessonId?: string
}

/** One fill-in field of the interview dossier. The learner's text lives in the dossier store. */
export interface DossierField {
  id: string
  label: string
  hint?: string
  placeholder?: string
  /** Render a one-line input instead of a textarea */
  singleLine?: boolean
  /** Textarea height in rows (default 4) */
  rows?: number
}

interface DossierSectionBase {
  id: string
  title: string
  description: string
  /** Lesson that teaches the method behind this section */
  lessonId?: string
}

/** A block of the interview dossier; the kind decides which editor is rendered. */
export type DossierSection =
  | (DossierSectionBase & { kind: 'fields'; fields: DossierField[] })
  /** Repeatable STAR project stories */
  | (DossierSectionBase & { kind: 'stories' })
  /** Requirement-to-evidence matrix for one job posting */
  | (DossierSectionBase & { kind: 'requirements' })
  | (DossierSectionBase & { kind: 'checklist'; items: { id: string; label: string }[] })

/** Presentation drill: free-speech prompt practiced against a timer. */
export interface PitchDrill {
  id: string
  title: string
  description: string
  /** Allowed durations in seconds */
  durations: number[]
  reflectionChecklist: string[]
}
