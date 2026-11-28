export type NavDestination =
  | 'inicio'
  | 'caminho'
  | 'aulas'
  | 'materiais'
  | 'progresso';

export type SecondaryRoute =
  | 'orientacao'
  | 'seguranca'
  | 'ajuda'
  | null;

export type LessonCategory =
  | 'Primeiros passos'
  | 'Corpo e percepção'
  | 'Respiração e tensão'
  | 'Rotina de prática'
  | 'Confiança e comunicação'
  | 'Revisões';

export type EaseRating = 'tranquilo' | 'moderado' | 'desafiador';

export interface LessonSection {
  heading: string;
  paragraphs: string[];
}

export interface LessonActivity {
  title: string;
  description: string;
  type: 'breathing' | 'reflection' | 'checklist-guide' | 'communication' | 'schedule';
  steps: string[];
  cautionNote?: string;
}

export interface LessonMediaConfig {
  videoUrl: string;
  posterUrl: string;
  captionsUrl: string;
  videoDurationLabel?: string;
  hasPracticalDemonstration?: boolean;
  reviewedForRelease: boolean;
  reviewNote?: string;
}

export interface DayLesson {
  day: number;
  week: 1 | 2 | 3;
  title: string;
  category: LessonCategory;
  objective: string;
  readingDurationLabel: string;
  sections: LessonSection[];
  activity: LessonActivity;
  checklist: string[];
  showAnatomicalDiagram?: boolean;
}

export interface MaterialSectionData {
  id: 'alimentacao' | 'tranquilidade' | 'modo-noite' | 'continuidade';
  title: string;
  subtitle: string;
  intro: string;
  educationalNotice: string;
  blocks: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  checklist?: string[];
}

export interface ContinuityPlan {
  daysPerWeek: number;
  preferredPeriod: 'manha' | 'tarde' | 'noite';
  focusTopic: LessonCategory;
}

export interface LocalProgressState {
  onboardingCompleted: boolean;
  completedDays: number[];
  lastVisitedDay: number | null;
  checkedItems: Record<number, number[]>;
  easeRatings: Record<number, EaseRating>;
  preferredReminderTime: string;
  browserNotificationsEnabled: boolean;
  nightModeChecklist: number[];
  continuityPlan: ContinuityPlan;
  updatedAt: string;
}
