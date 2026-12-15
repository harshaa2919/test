import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import type {
  Difficulty,
  LanguageDisplay,
  McqQuestion,
  OptionKey,
  QuestionFilters,
  SectionId,
} from '../types/mcq';
import { OFFICIAL_SYLLABUS } from '../data/syllabus';
import { filterQuestions } from '../utils/examEngine';
import { BilingualExplanation } from './BilingualExplanation';

interface PracticeViewProps {
  questions: McqQuestion[];
  answers: Record<string, OptionKey>;
  bookmarkedIds: Set<string>;
  language: LanguageDisplay;
  filters: QuestionFilters;
  onChangeLanguage: (lang: LanguageDisplay) => void;
  onChangeFilters: (next: QuestionFilters) => void;
  onSelectAnswer: (questionId: string, option: OptionKey) => void;
  onClearAnswer: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onResetProgress: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function PracticeView({
  questions,
  answers,
  bookmarkedIds,
  language,
  filters,
  onChangeLanguage,
  onChangeFilters,
  onSelectAnswer,
  onClearAnswer,
  onToggleBookmark,
  onResetProgress,
}: PracticeViewProps) {
  const filteredQuestions = React.useMemo(
    () => filterQuestions(questions, filters, bookmarkedIds),
    [questions, filters, bookmarkedIds],
  );

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    if (currentIndex >= filteredQuestions.length) {
      setCurrentIndex(0);
    }
  }, [filteredQuestions.length, currentIndex]);

  const activeQuestion = filteredQuestions[currentIndex];

  const availableSubtopics = React.useMemo(() => {
    if (filters.section === 'all') {
      return OFFICIAL_SYLLABUS.flatMap((s) => s.subtopics);
    }
    const found = OFFICIAL_SYLLABUS.find((s) => s.id === filters.section);
    return found ? found.subtopics : [];
  }, [filters.section]);

  const totalAnswered = React.useMemo(
    () => questions.filter((q) => Boolean(answers[q.id])).length,
    [questions, answers],
  );

  const totalCorrect = React.useMemo(
    () =>
      questions.filter(
        (q) => answers[q.id] && answers[q.id] === q.correctAnswer,
      ).length,
    [questions, answers],
  );

  const accuracyPct =
    totalAnswered === 0 ? 0 : Math.round((totalCorrect / totalAnswered) * 100);

  const handleResetFilters = () => {
    onChangeFilters({
      section: 'all',
      subtopicCode: 'all',
      difficulty: 'all',
      bookmarkedOnly: false,
      searchQuery: '',
    });
    setCurrentIndex(0);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Generative AI Foundations Study Workbench
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Practice exam-accurate Certiport questions mapped directly to Sections 1–4 with instant English and Marathi explanations.
          </p>
        </div>

        <div
          role="group"
          aria-label="Explanation language display"
          className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start md:self-auto shrink-0"
        >
          {(
            [
              { id: 'both', label: 'EN + मराठी' },
              { id: 'en', label: 'English' },
              { id: 'mr', label: 'मराठी' },
            ] as { id: LanguageDisplay; label: string }[]
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onChangeLanguage(mode.id)}
              aria-pressed={language === mode.id}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                language === mode.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Stage */}
        <section
          aria-label="Active Practice Question"
          className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
        >
          {!activeQuestion ? (
            <div className="py-12 text-center space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">
                No matching questions found
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your current section, difficulty, or search filters returned zero questions. Reset the filters to return to the full bank.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          ) : (
            (() => {
              const selected = answers[activeQuestion.id];
              const isBookmarked = bookmarkedIds.has(activeQuestion.id);
              const isAnswered = Boolean(selected);
              const isCorrectChoice = selected === activeQuestion.correctAnswer;

              return (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-700">
                        {currentIndex + 1} / {filteredQuestions.length}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Section {activeQuestion.section} ({activeQuestion.subtopicCode})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeQuestion.subtopicTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-700">
                        {activeQuestion.difficulty}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(activeQuestion.id)}
                      aria-pressed={isBookmarked}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isBookmarked
                          ? 'bg-blue-50 border-blue-200 text-blue-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-blue-700 text-blue-700' : ''}`}
                        aria-hidden="true"
                      />
                      {isBookmarked ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  <h2 className="mt-6 text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
                    {activeQuestion.question}
                  </h2>

                  <div className="mt-6 space-y-3" role="group" aria-label="Answer choices">
                    {OPTION_KEYS.map((key) => {
                      const optionText = activeQuestion.options[key];
                      const isSelected = selected === key;
                      const isCorrectOption = key === activeQuestion.correctAnswer;

                      let containerClasses =
                        'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-800';
                      let badgeClasses = 'bg-slate-100 text-slate-700';

                      if (isAnswered) {
                        if (isCorrectOption) {
                          containerClasses =
                            'bg-emerald-50/70 border-emerald-500 text-slate-900';
                          badgeClasses = 'bg-emerald-600 text-white';
                        } else if (isSelected) {
                          containerClasses =
                            'bg-red-50/70 border-red-400 text-slate-900';
                          badgeClasses = 'bg-red-600 text-white';
                        } else {
                          containerClasses =
                            'bg-white border-slate-200 text-slate-500 opacity-85';
                        }
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onSelectAnswer(activeQuestion.id, key)}
                          aria-pressed={isSelected}
                          className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 flex items-start gap-3.5 min-h-[52px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${containerClasses}`}
                        >
                          <span
                            className={`font-mono text-xs font-semibold w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${badgeClasses}`}
                          >
                            {key}
                          </span>
                          <span className="flex-1 text-sm sm:text-base leading-relaxed">
                            {optionText}
                          </span>
                          {isAnswered && isCorrectOption && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 mt-1">
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              Correct
                            </span>
                          )}
                          {isAnswered && isSelected && !isCorrectOption && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0 mt-1">
                              <XCircle className="w-4 h-4" aria-hidden="true" />
                              Incorrect
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-5 px-4 py-3 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                        isCorrectChoice
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-red-50 border-red-200 text-red-900'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        {isCorrectChoice ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                            <span>Correct — Well reasoned.</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-red-700" aria-hidden="true" />
                            <span>
                              Incorrect — Option {activeQuestion.correctAnswer} is correct.
                            </span>
                          </>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onClearAnswer(activeQuestion.id)}
                        className="text-xs font-semibold underline underline-offset-2 hover:opacity-80 cursor-pointer"
                      >
                        Try Again
                      </button>
                    </div>
                  )}

                  {isAnswered && (
                    <BilingualExplanation
                      question={activeQuestion}
                      language={language}
                      selectedOption={selected}
                    />
                  )}

                  <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      Previous
                    </button>

                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      ID: {activeQuestion.id}
                    </span>

                    <button
                      type="button"
                      disabled={currentIndex >= filteredQuestions.length - 1}
                      onClick={() =>
                        setCurrentIndex((i) =>
                          Math.min(filteredQuestions.length - 1, i + 1),
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })()
          )}
        </section>

        {/* Right Control & Progress Deck */}
        <aside
          aria-label="Study controls and question navigator"
          className="lg:col-span-4 space-y-6"
        >
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                Study Progress
              </h2>
              {totalAnswered > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
                >
                  Clear Progress
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Answered</div>
                <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {totalAnswered}/{questions.length}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Accuracy</div>
                <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {accuracyPct}%
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Saved</div>
                <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {bookmarkedIds.size}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Filter Question Bank
            </h2>

            <div>
              <label
                htmlFor="practice-search"
                className="block text-xs font-medium text-slate-600 mb-1.5"
              >
                Search keywords or tools
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="practice-search"
                  type="search"
                  value={filters.searchQuery}
                  onChange={(e) => {
                    onChangeFilters({ ...filters, searchQuery: e.target.value });
                    setCurrentIndex(0);
                  }}
                  placeholder="e.g. diffusion, glossary, IP..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="section-select"
                className="block text-xs font-medium text-slate-600 mb-1.5"
              >
                Syllabus Section
              </label>
              <select
                id="section-select"
                value={filters.section}
                onChange={(e) => {
                  const val = e.target.value as SectionId | 'all';
                  onChangeFilters({
                    ...filters,
                    section: val,
                    subtopicCode: 'all',
                  });
                  setCurrentIndex(0);
                }}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
              >
                <option value="all">All Sections (1–4)</option>
                {OFFICIAL_SYLLABUS.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    Section {sec.id}: {sec.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="subtopic-select"
                className="block text-xs font-medium text-slate-600 mb-1.5"
              >
                Sub-topic
              </label>
              <select
                id="subtopic-select"
                value={filters.subtopicCode}
                onChange={(e) => {
                  onChangeFilters({ ...filters, subtopicCode: e.target.value });
                  setCurrentIndex(0);
                }}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
              >
                <option value="all">All Sub-topics</option>
                {availableSubtopics.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.code} — {st.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-600 mb-1.5">
                Difficulty
              </div>
              <div
                role="group"
                aria-label="Filter by difficulty"
                className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-lg"
              >
                {(['all', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => {
                      onChangeFilters({
                        ...filters,
                        difficulty: diff as Difficulty | 'all',
                      });
                      setCurrentIndex(0);
                    }}
                    aria-pressed={filters.difficulty === diff}
                    className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      filters.difficulty === diff
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {diff === 'all' ? 'All' : diff}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.bookmarkedOnly}
                onChange={(e) => {
                  onChangeFilters({
                    ...filters,
                    bookmarkedOnly: e.target.checked,
                  });
                  setCurrentIndex(0);
                }}
                className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              <span className="text-sm text-slate-700">
                Show saved questions only ({bookmarkedIds.size})
              </span>
            </label>
          </div>

          {filteredQuestions.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-slate-900">
                  Question Navigator
                </h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {filteredQuestions.length} items
                </span>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {filteredQuestions.map((q, idx) => {
                  const ans = answers[q.id];
                  const isCurrent = idx === currentIndex;
                  const isCorrect = ans && ans === q.correctAnswer;
                  const isWrong = ans && ans !== q.correctAnswer;

                  let btnStyle =
                    'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400';
                  if (isCorrect) {
                    btnStyle =
                      'bg-emerald-50 border-emerald-300 text-emerald-800';
                  } else if (isWrong) {
                    btnStyle = 'bg-red-50 border-red-300 text-red-800';
                  }
                  if (isCurrent) {
                    btnStyle += ' ring-2 ring-blue-700 ring-offset-1';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Question ${idx + 1}: ${q.subtopicCode}${isCorrect ? ', answered correctly' : isWrong ? ', answered incorrectly' : ''}`}
                      className={`h-9 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
