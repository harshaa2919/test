import React from 'react';
import { QUESTIONS } from './data/questions';
import type {
  LanguageDisplay,
  OptionKey,
  QuestionFilters,
  SectionId,
} from './types/mcq';
import { TopBar, type ActiveTab } from './components/TopBar';
import { PracticeView } from './components/PracticeView';
import { ExamView } from './components/ExamView';
import { SyllabusView } from './components/SyllabusView';
import { JsonExportView } from './components/JsonExportView';

const STORAGE_ANSWERS_KEY = 'genai_prep_answers_v1';
const STORAGE_BOOKMARKS_KEY = 'genai_prep_bookmarks_v1';
const STORAGE_LANG_KEY = 'genai_prep_lang_v1';

function loadStoredAnswers(): Record<string, OptionKey> {
  try {
    const raw = window.localStorage.getItem(STORAGE_ANSWERS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, OptionKey>;
  } catch {
    return {};
  }
}

function loadStoredBookmarks(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_BOOKMARKS_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function loadStoredLanguage(): LanguageDisplay {
  try {
    const raw = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (raw === 'both' || raw === 'en' || raw === 'mr') return raw;
    return 'both';
  } catch {
    return 'both';
  }
}

export default function App() {
  const [activeTab, setActiveTab] = React.useState<ActiveTab>('practice');
  const [answers, setAnswers] = React.useState<Record<string, OptionKey>>(
    loadStoredAnswers,
  );
  const [bookmarkedIds, setBookmarkedIds] = React.useState<Set<string>>(
    loadStoredBookmarks,
  );
  const [language, setLanguage] = React.useState<LanguageDisplay>(
    loadStoredLanguage,
  );
  const [filters, setFilters] = React.useState<QuestionFilters>({
    section: 'all',
    subtopicCode: 'all',
    difficulty: 'all',
    bookmarkedOnly: false,
    searchQuery: '',
  });
  const [examAutoStartTick, setExamAutoStartTick] = React.useState(0);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers]);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_BOOKMARKS_KEY,
        JSON.stringify(Array.from(bookmarkedIds)),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  const handleSelectAnswer = (questionId: string, option: OptionKey) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleClearAnswer = (questionId: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    setAnswers({});
  };

  const handleStartQuickExam = () => {
    setActiveTab('exam');
    setExamAutoStartTick((t) => t + 1);
  };

  const handlePracticeSubtopic = (section: SectionId, subtopicCode: string) => {
    setFilters({
      section,
      subtopicCode,
      difficulty: 'all',
      bookmarkedOnly: false,
      searchQuery: '',
    });
    setActiveTab('practice');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onStartQuickExam={handleStartQuickExam}
      />

      <main className="flex-1">
        {activeTab === 'practice' && (
          <PracticeView
            questions={QUESTIONS}
            answers={answers}
            bookmarkedIds={bookmarkedIds}
            language={language}
            filters={filters}
            onChangeLanguage={setLanguage}
            onChangeFilters={setFilters}
            onSelectAnswer={handleSelectAnswer}
            onClearAnswer={handleClearAnswer}
            onToggleBookmark={handleToggleBookmark}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeTab === 'exam' && (
          <ExamView
            questions={QUESTIONS}
            language={language}
            autoStartTrigger={examAutoStartTick}
          />
        )}

        {activeTab === 'syllabus' && (
          <SyllabusView
            questions={QUESTIONS}
            language={language}
            onPracticeSubtopic={handlePracticeSubtopic}
          />
        )}

        {activeTab === 'json' && <JsonExportView questions={QUESTIONS} />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Certiport Generative AI Foundations Study Bank · Bilingual EN / मराठी</span>
          <span>{QUESTIONS.length} Syllabus-Mapped Questions · Sections 1–4</span>
        </div>
      </footer>
    </div>
  );
}
