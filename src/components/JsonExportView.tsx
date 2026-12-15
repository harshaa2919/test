import React from 'react';
import { Check, Copy, Download } from 'lucide-react';
import type { McqQuestion, SectionId } from '../types/mcq';
import { OFFICIAL_SYLLABUS } from '../data/syllabus';

interface JsonExportViewProps {
  questions: McqQuestion[];
}

export function JsonExportView({ questions }: JsonExportViewProps) {
  const [sectionFilter, setSectionFilter] = React.useState<SectionId | 'all'>(
    'all',
  );
  const [copied, setCopied] = React.useState(false);

  const exportItems = React.useMemo(() => {
    if (sectionFilter === 'all') return questions;
    return questions.filter((q) => q.section === sectionFilter);
  }, [questions, sectionFilter]);

  const jsonText = React.useMemo(
    () => JSON.stringify(exportItems, null, 2),
    [exportItems],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      sectionFilter === 'all'
        ? 'certiport-genai-foundations-mcqs.json'
        : `certiport-genai-section-${sectionFilter}-mcqs.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Strict JSON Dataset & Schema Inspector
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Inspect, copy, or download the structured bilingual MCQ array conforming strictly to the Certiport exam author schema.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <select
            aria-label="Filter JSON export by section"
            value={sectionFilter}
            onChange={(e) =>
              setSectionFilter(e.target.value as SectionId | 'all')
            }
            className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
          >
            <option value="all">All Sections ({questions.length})</option>
            {OFFICIAL_SYLLABUS.map((s) => (
              <option key={s.id} value={s.id}>
                Section {s.id}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copy JSON
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download .json
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-5 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <span className="font-mono font-semibold">
            {exportItems.length} MCQ objects · EN + Marathi
          </span>
          <span className="font-mono text-slate-500">application/json</span>
        </div>

        <pre className="p-5 text-xs font-mono text-slate-800 overflow-x-auto max-h-[640px] leading-relaxed bg-white">
          {jsonText}
        </pre>
      </div>
    </div>
  );
}
