import React from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type {
  LanguageDisplay,
  McqQuestion,
  OptionKey,
  SectionId,
} from '../types/mcq';
import { OFFICIAL_SYLLABUS } from '../data/syllabus';
import {
  buildExamQuestions,
  formatTimer,
  scoreExam,
} from '../utils/examEngine';
import { BilingualExplanation } from './BilingualExplanation';

interface ExamViewProps {
  questions: McqQuestion[];
  language: LanguageDisplay;
  autoStartTrigger?: number;
}

type ExamStage = 'setup' | 'active' | 'results';
const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function ExamView({
  questions,
  language,
  autoStartTrigger = 0,
}: ExamViewProps) {
  const [stage, setStage] = React.useState<ExamStage>('setup');
  const [questionCount, setQuestionCount] = React.useState<number>(10);
  const [sectionFocus, setSectionFocus] = React.useState<SectionId | 'all'>('all');
  const [timeMinutes, setTimeMinutes] = React.useState<number>(15);

  const [examQuestions, setExamQuestions] = React.useState<McqQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, OptionKey>>({});
  const [flaggedIds, setFlaggedIds] = React.useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = React.useState(900);
  const [expandedReviewId, setExpandedReviewId] = React.useState<string | null>(
    null,
  );

  const startExam = React.useCallback(
    (count = questionCount, section = sectionFocus, mins = timeMinutes) => {
      const selected = buildExamQuestions(questions, count, section);
      setExamQuestions(selected);
      setAnswers({});
      setFlaggedIds(new Set());
      setCurrentIndex(0);
      setSecondsLeft(mins * 60);
      setExpandedReviewId(null);
      setStage('active');
    },
    [questions, questionCount, sectionFocus, timeMinutes],
  );

  React.useEffect(() => {
    if (autoStartTrigger > 0) {
      startExam(10, 'all', 15);
    }
  }, [autoStartTrigger, startExam]);

  React.useEffect(() => {
    if (stage !== 'active') return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setStage('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  const toggleFlag = (id: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  if (stage === 'setup') {
    const availableCount =
      sectionFocus === 'all'
        ? questions.length
        : questions.filter((q) => q.section === sectionFocus).length;

    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Mock Certification Exam Simulator
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            Simulate timed Certiport Generative AI Foundations exam conditions. Answers remain hidden until you submit, followed by a section-by-section score report and bilingual review.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label
                htmlFor="exam-section"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Syllabus Scope
              </label>
              <select
                id="exam-section"
                value={sectionFocus}
                onChange={(e) =>
                  setSectionFocus(e.target.value as SectionId | 'all')
                }
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
              >
                <option value="all">All Sections ({questions.length} available)</option>
                {OFFICIAL_SYLLABUS.map((s) => {
                  const count = questions.filter((q) => q.section === s.id).length;
                  return (
                    <option key={s.id} value={s.id}>
                      Section {s.id}: {s.title} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label
                htmlFor="exam-length"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Exam Length
              </label>
              <select
                id="exam-length"
                value={Math.min(questionCount, availableCount)}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
              >
                {[5, 10, 15, questions.length]
                  .filter((n, idx, arr) => arr.indexOf(n) === idx && n <= availableCount)
                  .map((n) => (
                    <option key={n} value={n}>
                      {n} Questions
                    </option>
                  ))}
                {availableCount < 5 && (
                  <option value={availableCount}>
                    All {availableCount} Questions
                  </option>
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="exam-time"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Time Limit
              </label>
              <select
                id="exam-time"
                value={timeMinutes}
                onChange={(e) => setTimeMinutes(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
              >
                <option value={10}>10 Minutes</option>
                <option value={15}>15 Minutes</option>
                <option value={25}>25 Minutes</option>
                <option value={45}>45 Minutes (Standard Certiport Pace)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-slate-600">
              Passing Benchmark:{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                70%
              </span>{' '}
              · Bilingual review unlocked on submission
            </div>

            <button
              type="button"
              onClick={() =>
                startExam(
                  Math.min(questionCount, availableCount),
                  sectionFocus,
                  timeMinutes,
                )
              }
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Begin Exam Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'active') {
    const q = examQuestions[currentIndex];
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:px-6 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm">
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              Question {currentIndex + 1} of {examQuestions.length}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-600 tabular-nums">
              {answeredCount} answered
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              aria-label="Time remaining"
              className={`inline-flex items-center gap-1.5 font-mono text-sm font-semibold px-3 py-1.5 rounded-lg border tabular-nums ${
                secondsLeft <= 120
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              {formatTimer(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={() => setStage('results')}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Submit Exam
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="text-xs text-slate-500">
                Section {q.section} · Sub-topic {q.subtopicCode} · {q.difficulty}
              </div>

              <button
                type="button"
                onClick={() => toggleFlag(q.id)}
                aria-pressed={flaggedIds.has(q.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  flaggedIds.has(q.id)
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                {flaggedIds.has(q.id) ? 'Flagged' : 'Flag for Review'}
              </button>
            </div>

            <h2 className="mt-6 text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
              {q.question}
            </h2>

            <div className="mt-6 space-y-3" role="group" aria-label="Exam options">
              {OPTION_KEYS.map((key) => {
                const isSelected = answers[q.id] === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: key }))
                    }
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 flex items-start gap-3.5 min-h-[52px] cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/80 border-blue-600 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {key}
                    </span>
                    <span className="flex-1 text-sm sm:text-base leading-relaxed">
                      {q.options[key]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Previous
              </button>

              {currentIndex < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) =>
                      Math.min(examQuestions.length - 1, i + 1),
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStage('results')}
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                >
                  Finish & Grade
                </button>
              )}
            </div>
          </section>

          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Exam Question Grid
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {examQuestions.map((item, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(answers[item.id]);
                const isFlagged = flaggedIds.has(item.id);

                let style = 'bg-slate-50 border-slate-200 text-slate-700';
                if (isFlagged) {
                  style = 'bg-amber-50 border-amber-300 text-amber-900';
                } else if (isAnswered) {
                  style = 'bg-blue-50 border-blue-300 text-blue-800';
                }
                if (isCurrent) {
                  style += ' ring-2 ring-blue-700 ring-offset-1';
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Exam question ${idx + 1}${isAnswered ? ', answered' : ', unanswered'}${isFlagged ? ', flagged' : ''}`}
                    className={`h-10 rounded-lg border font-mono text-xs font-semibold tabular-nums cursor-pointer ${style}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 space-y-1">
              <div>Blue outline = Answered</div>
              <div>Amber = Flagged for review</div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  const result = scoreExam(examQuestions, answers, 70);

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold">
            {result.passed ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700">
                  Passed Mock Benchmark (70%+ Required)
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-red-600" aria-hidden="true" />
                <span className="text-red-700">
                  Needs Review — Below 70% Passing Benchmark
                </span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            Score: {result.percentage}% ({result.correctCount} / {result.totalQuestions} correct)
          </h1>
          <p className="text-sm text-slate-600">
            Answered {result.answeredCount} of {result.totalQuestions} questions. Expand any item below to review the English and Marathi rationale.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Configure New Exam
          </button>
          <button
            type="button"
            onClick={() => startExam()}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
          >
            Retake Exam
          </button>
        </div>
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <h2 className="text-base font-semibold text-slate-900">
          Performance by Syllabus Section
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {result.sectionBreakdown.map((sec) => (
            <div
              key={sec.section}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-slate-900">
                  Section {sec.section}: {sec.sectionTitle}
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                  {sec.percentage}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    sec.percentage >= 70 ? 'bg-emerald-600' : 'bg-blue-700'
                  }`}
                  style={{ width: `${sec.percentage}%` }}
                />
              </div>
              <div className="text-xs text-slate-500 tabular-nums">
                {sec.correct} of {sec.total} questions correct
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900">
          Detailed Question Review
        </h2>

        {examQuestions.map((item, idx) => {
          const userChoice = answers[item.id];
          const isCorrect = userChoice === item.correctAnswer;
          const isExpanded = expandedReviewId === item.id;

          return (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() =>
                  setExpandedReviewId(isExpanded ? null : item.id)
                }
                aria-expanded={isExpanded}
                className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700">
                      Q{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Sub-topic {item.subtopicCode}</span>
                    <span aria-hidden="true">·</span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Correct ({userChoice})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {userChoice
                          ? `Selected ${userChoice} (Correct: ${item.correctAnswer})`
                          : `Unanswered (Correct: ${item.correctAnswer})`}
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-900">
                    {item.question}
                  </p>
                </div>

                <span className="text-xs font-semibold text-blue-700 shrink-0 mt-1">
                  {isExpanded ? 'Hide Details' : 'Inspect'}
                </span>
              </button>

              {isExpanded && (
                <div className="px-5 pb-6">
                  <BilingualExplanation
                    question={item}
                    language={language}
                    selectedOption={userChoice}
                  />
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
