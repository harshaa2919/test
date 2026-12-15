import React from 'react';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { OFFICIAL_SYLLABUS } from '../data/syllabus';
import type { LanguageDisplay, McqQuestion, SectionId } from '../types/mcq';
import { BilingualExplanation } from './BilingualExplanation';

interface SyllabusViewProps {
  questions: McqQuestion[];
  language: LanguageDisplay;
  onPracticeSubtopic: (section: SectionId, subtopicCode: string) => void;
}

export function SyllabusView({
  questions,
  language,
  onPracticeSubtopic,
}: SyllabusViewProps) {
  const [expandedQuestionId, setExpandedQuestionId] = React.useState<
    string | null
  >(null);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          Official Certiport Syllabus & Question Bank
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
          Every question maps strictly to one of the 17 official sub-topics across Sections 1–4. Explore objectives or jump straight into targeted practice.
        </p>
      </div>

      <div className="space-y-6">
        {OFFICIAL_SYLLABUS.map((section) => {
          const sectionQuestions = questions.filter(
            (q) => q.section === section.id,
          );

          return (
            <section
              key={section.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    Section {section.id}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {section.title}
                  </h2>
                </div>
                <div className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  {section.subtopics.length} sub-topics · {sectionQuestions.length} MCQs
                </div>
              </div>

              <div className="divide-y divide-slate-200">
                {section.subtopics.map((subtopic) => {
                  const mapped = sectionQuestions.filter(
                    (q) => q.subtopicCode === subtopic.code,
                  );

                  return (
                    <div key={subtopic.code} className="p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="text-base font-semibold text-slate-900">
                            <span className="font-mono text-blue-700 mr-2">
                              {subtopic.code}
                            </span>
                            {subtopic.title}
                          </h3>
                          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                            {subtopic.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onPracticeSubtopic(section.id, subtopic.code)
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                        >
                          Practice ({mapped.length})
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {mapped.length > 0 && (
                        <div className="space-y-2 pt-2">
                          {mapped.map((q) => {
                            const isOpen = expandedQuestionId === q.id;
                            return (
                              <div
                                key={q.id}
                                className="rounded-xl border border-slate-200 bg-slate-50/40"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedQuestionId(isOpen ? null : q.id)
                                  }
                                  aria-expanded={isOpen}
                                  className="w-full text-left px-4 py-3 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    {isOpen ? (
                                      <ChevronDown
                                        className="w-4 h-4 text-slate-400 shrink-0"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <ChevronRight
                                        className="w-4 h-4 text-slate-400 shrink-0"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span className="text-sm font-medium text-slate-800 truncate">
                                      {q.question}
                                    </span>
                                  </div>

                                  <span className="font-mono text-xs text-slate-500 whitespace-nowrap shrink-0">
                                    {q.difficulty} · Ans: {q.correctAnswer}
                                  </span>
                                </button>

                                {isOpen && (
                                  <div className="px-4 pb-5 pt-2 border-t border-slate-200 bg-white rounded-b-xl">
                                    <p className="text-sm font-semibold text-slate-900 mb-3">
                                      {q.question}
                                    </p>
                                    <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-700 mb-2">
                                      {(['A', 'B', 'C', 'D'] as const).map(
                                        (k) => (
                                          <div
                                            key={k}
                                            className={`p-2.5 rounded-lg border ${
                                              k === q.correctAnswer
                                                ? 'bg-emerald-50 border-emerald-200 font-medium text-emerald-950'
                                                : 'bg-slate-50 border-slate-200'
                                            }`}
                                          >
                                            <span className="font-mono font-semibold mr-1.5">
                                              {k}.
                                            </span>
                                            {q.options[k]}
                                          </div>
                                        ),
                                      )}
                                    </div>
                                    <BilingualExplanation
                                      question={q}
                                      language={language}
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
