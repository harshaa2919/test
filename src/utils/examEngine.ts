import type {
  ExamResult,
  McqQuestion,
  OptionKey,
  QuestionFilters,
  SectionId,
  SectionScore,
} from '../types/mcq';

const SECTION_TITLES: Record<SectionId, string> = {
  '1': 'Generative AI Methods and Methodologies',
  '2': 'Basic Prompt Engineering',
  '3': 'Prompt Refinement',
  '4': 'Ethics, Law, and Societal Impact',
};

export function filterQuestions(
  questions: McqQuestion[],
  filters: QuestionFilters,
  bookmarkedIds: Set<string> = new Set(),
): McqQuestion[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  return questions.filter((q) => {
    if (filters.section !== 'all' && q.section !== filters.section) {
      return false;
    }
    if (
      filters.subtopicCode !== 'all' &&
      q.subtopicCode !== filters.subtopicCode
    ) {
      return false;
    }
    if (filters.difficulty !== 'all' && q.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.bookmarkedOnly && !bookmarkedIds.has(q.id)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        q.question,
        q.subtopicCode,
        q.subtopicTitle,
        q.sectionTitle,
        q.explanationEN,
        q.memoryTip,
        ...Object.values(q.options),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function buildExamQuestions(
  questions: McqQuestion[],
  count: number,
  sectionFilter: SectionId | 'all' = 'all',
  shuffleFn: <T>(items: T[]) => T[] = defaultShuffle,
): McqQuestion[] {
  const pool =
    sectionFilter === 'all'
      ? [...questions]
      : questions.filter((q) => q.section === sectionFilter);
  const shuffled = shuffleFn(pool);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

function defaultShuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function scoreExam(
  examQuestions: McqQuestion[],
  answers: Record<string, OptionKey>,
  passingThreshold = 70,
): ExamResult {
  const totalQuestions = examQuestions.length;
  let answeredCount = 0;
  let correctCount = 0;

  const sectionTotals: Record<SectionId, { correct: number; total: number }> = {
    '1': { correct: 0, total: 0 },
    '2': { correct: 0, total: 0 },
    '3': { correct: 0, total: 0 },
    '4': { correct: 0, total: 0 },
  };

  for (const q of examQuestions) {
    sectionTotals[q.section].total += 1;
    const selected = answers[q.id];
    if (selected) {
      answeredCount += 1;
      if (selected === q.correctAnswer) {
        correctCount += 1;
        sectionTotals[q.section].correct += 1;
      }
    }
  }

  const percentage =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  const sectionBreakdown: SectionScore[] = (['1', '2', '3', '4'] as SectionId[])
    .filter((id) => sectionTotals[id].total > 0)
    .map((id) => {
      const { correct, total } = sectionTotals[id];
      return {
        section: id,
        sectionTitle: SECTION_TITLES[id],
        correct,
        total,
        percentage: total === 0 ? 0 : Math.round((correct / total) * 100),
      };
    });

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    percentage,
    passed: totalQuestions > 0 && percentage >= passingThreshold,
    sectionBreakdown,
  };
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function validateMcqDataset(questions: McqQuestion[]): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const keys: OptionKey[] = ['A', 'B', 'C', 'D'];

  for (const q of questions) {
    if (seenIds.has(q.id)) {
      errors.push(`Duplicate question id: ${q.id}`);
    }
    seenIds.add(q.id);

    if (!keys.includes(q.correctAnswer)) {
      errors.push(`Invalid correctAnswer on ${q.id}: ${q.correctAnswer}`);
    }
    if (!q.explanationEN.trim() || !q.explanationMR.trim()) {
      errors.push(`Missing bilingual explanation on ${q.id}`);
    }
    if (!q.memoryTip.trim()) {
      errors.push(`Missing memoryTip on ${q.id}`);
    }

    for (const k of keys) {
      const opt = q.options[k];
      if (!opt || !opt.trim()) {
        errors.push(`Missing option ${k} on ${q.id}`);
      } else {
        const lower = opt.toLowerCase();
        if (
          lower.includes('all of the above') ||
          lower.includes('none of the above')
        ) {
          errors.push(`Banned option wording ("${opt}") on ${q.id}`);
        }
      }
      const exp = q.optionExplanations[k];
      if (!exp || !exp.en.trim() || !exp.mr.trim()) {
        errors.push(`Missing EN/MR optionExplanation ${k} on ${q.id}`);
      }
    }
  }

  return errors;
}
