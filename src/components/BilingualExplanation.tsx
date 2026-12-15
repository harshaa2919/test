import { CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import type { LanguageDisplay, McqQuestion, OptionKey } from '../types/mcq';

interface BilingualExplanationProps {
  question: McqQuestion;
  language: LanguageDisplay;
  selectedOption?: OptionKey;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function BilingualExplanation({
  question,
  language,
  selectedOption,
}: BilingualExplanationProps) {
  const showEN = language === 'both' || language === 'en';
  const showMR = language === 'both' || language === 'mr';

  return (
    <div className="mt-6 pt-6 border-t border-slate-200 space-y-6">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">
          Explanation & Bilingual Rationale
        </h3>

        <div
          className={`grid gap-4 ${
            showEN && showMR ? 'md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {showEN && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-semibold text-slate-500 mb-1.5">
                English Explanation
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {question.explanationEN}
              </p>
            </div>
          )}

          {showMR && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-semibold text-slate-500 mb-1.5">
                मराठी स्पष्टीकरण
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {question.explanationMR}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-900">
          Option-by-Option Breakdown
        </h4>

        <div className="space-y-2.5">
          {OPTION_KEYS.map((key) => {
            const isCorrect = key === question.correctAnswer;
            const isUserChoice = selectedOption === key;
            const detail = question.optionExplanations[key];

            return (
              <div
                key={key}
                className={`p-3.5 rounded-xl border text-sm ${
                  isCorrect
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : isUserChoice
                      ? 'bg-red-50/60 border-red-200'
                      : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                      {key}
                    </span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Correct Answer
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                        <XCircle className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        Distractor
                      </span>
                    )}
                  </div>
                  {isUserChoice && (
                    <span className="text-xs font-medium text-slate-600">
                      Your selection
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  {showEN && (
                    <p className="text-slate-700 leading-relaxed">{detail.en}</p>
                  )}
                  {showMR && (
                    <p className="text-slate-700 leading-relaxed">{detail.mr}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start gap-3">
        <Lightbulb
          className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div>
          <div className="text-xs font-semibold text-blue-900 mb-0.5">
            Memory Tip
          </div>
          <p className="text-sm text-blue-900/90 leading-relaxed">
            {question.memoryTip}
          </p>
        </div>
      </div>
    </div>
  );
}
