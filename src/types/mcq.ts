export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type SectionId = '1' | '2' | '3' | '4';

export type LanguageDisplay = 'both' | 'en' | 'mr';

export interface OptionExplanation {
  en: string;
  mr: string;
}

export interface McqQuestion {
  id: string;
  section: SectionId;
  sectionTitle: string;
  subtopicCode: string;
  subtopicTitle: string;
  difficulty: Difficulty;
  question: string;
  options: Record<OptionKey, string>;
  correctAnswer: OptionKey;
  explanationEN: string;
  explanationMR: string;
  optionExplanations: Record<OptionKey, OptionExplanation>;
  memoryTip: string;
}

export interface SyllabusSubtopic {
  code: string;
  title: string;
  bullets: string[];
}

export interface SyllabusSection {
  id: SectionId;
  title: string;
  subtopics: SyllabusSubtopic[];
}

export interface QuestionFilters {
  section: SectionId | 'all';
  subtopicCode: string | 'all';
  difficulty: Difficulty | 'all';
  bookmarkedOnly: boolean;
  searchQuery: string;
}

export interface SectionScore {
  section: SectionId;
  sectionTitle: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface ExamResult {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  percentage: number;
  passed: boolean;
  sectionBreakdown: SectionScore[];
}
