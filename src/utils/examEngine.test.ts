import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { OFFICIAL_SYLLABUS } from '../data/syllabus';
import {
  buildExamQuestions,
  filterQuestions,
  formatTimer,
  scoreExam,
  validateMcqDataset,
} from './examEngine';
import type { OptionKey, QuestionFilters } from '../types/mcq';

test('MCQ dataset passes all structural and bilingual quality rules', () => {
  const errors = validateMcqDataset(QUESTIONS);
  assert.deepEqual(errors, []);
  assert.ok(QUESTIONS.length >= 20);

  const coveredSubtopics = new Set(QUESTIONS.map((q) => q.subtopicCode));
  const allSyllabusSubtopics = OFFICIAL_SYLLABUS.flatMap((s) =>
    s.subtopics.map((st) => st.code),
  );
  for (const code of allSyllabusSubtopics) {
    assert.ok(
      coveredSubtopics.has(code),
      `Expected at least one question for syllabus subtopic ${code}`,
    );
  }
});

test('filterQuestions filters accurately by section, difficulty, bookmark, and search query', () => {
  const baseFilters: QuestionFilters = {
    section: 'all',
    subtopicCode: 'all',
    difficulty: 'all',
    bookmarkedOnly: false,
    searchQuery: '',
  };

  assert.equal(filterQuestions(QUESTIONS, baseFilters).length, QUESTIONS.length);

  const sec4 = filterQuestions(QUESTIONS, { ...baseFilters, section: '4' });
  assert.ok(sec4.length > 0);
  assert.ok(sec4.every((q) => q.section === '4'));

  const hardOnly = filterQuestions(QUESTIONS, {
    ...baseFilters,
    difficulty: 'Hard',
  });
  assert.ok(hardOnly.length > 0);
  assert.ok(hardOnly.every((q) => q.difficulty === 'Hard'));

  const bookmarks = new Set([QUESTIONS[0].id, QUESTIONS[2].id]);
  const bookmarked = filterQuestions(
    QUESTIONS,
    { ...baseFilters, bookmarkedOnly: true },
    bookmarks,
  );
  assert.equal(bookmarked.length, 2);

  const searchResult = filterQuestions(QUESTIONS, {
    ...baseFilters,
    searchQuery: 'diffusion',
  });
  assert.ok(searchResult.some((q) => q.subtopicCode === '1.2'));
});

test('buildExamQuestions limits pool to section and requested count', () => {
  const noShuffle = <T,>(items: T[]) => items;
  const exam = buildExamQuestions(QUESTIONS, 5, '1', noShuffle);
  assert.equal(exam.length, 5);
  assert.ok(exam.every((q) => q.section === '1'));
});

test('scoreExam computes total percentage, pass state, and section breakdown', () => {
  const subset = QUESTIONS.slice(0, 4);
  const answers: Record<string, OptionKey> = {
    [subset[0].id]: subset[0].correctAnswer,
    [subset[1].id]: subset[1].correctAnswer,
    [subset[2].id]: subset[2].correctAnswer,
    [subset[3].id]: subset[3].correctAnswer === 'A' ? 'B' : 'A',
  };

  const result = scoreExam(subset, answers, 70);
  assert.equal(result.totalQuestions, 4);
  assert.equal(result.answeredCount, 4);
  assert.equal(result.correctCount, 3);
  assert.equal(result.percentage, 75);
  assert.equal(result.passed, true);
  assert.ok(result.sectionBreakdown.length >= 1);
});

test('formatTimer renders MM:SS strings cleanly and clamps negative values', () => {
  assert.equal(formatTimer(0), '00:00');
  assert.equal(formatTimer(65), '01:05');
  assert.equal(formatTimer(1200), '20:00');
  assert.equal(formatTimer(-10), '00:00');
});
