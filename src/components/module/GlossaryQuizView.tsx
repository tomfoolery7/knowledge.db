import { ArrowRight, Check, RotateCcw, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Chapter, GlossaryEntry, QuizQuestion } from '../../data/types';
import { MathText } from '../MathText';

interface GlossaryQuizViewProps {
  glossary: GlossaryEntry[];
  quiz: QuizQuestion[];
  chapters: Chapter[];
  onOpenChapter: (chapterId: string) => void;
}

export function GlossaryQuizView({ glossary, quiz, chapters, onOpenChapter }: GlossaryQuizViewProps) {
  const initialTab = glossary.length > 0 ? 'glossary' : 'quiz';
  const [tab, setTab] = useState<'glossary' | 'quiz'>(initialTab);
  const [query, setQuery] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const getChapterByNumber = (num: string) => chapters.find((ch) => ch.number === num);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q)
    );
  }, [glossary, query]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = quiz.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-16 space-y-10">
      <div className="pb-8 border-b border-[#1E1E1E]">
        <h1 className="font-sans tracking-tight text-3xl sm:text-4xl text-[#EFEFEF] font-medium">
          Glossary &amp; Quiz
        </h1>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1 rounded-lg w-fit">
          {glossary.length > 0 && (
            <button
              type="button"
              onClick={() => setTab('glossary')}
              className={`px-4 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === 'glossary' ? 'bg-[#EFEFEF] text-[#080808] rounded-md' : 'text-[#858585] hover:text-[#EFEFEF] rounded-md'
              }`}
            >
              Glossary ({glossary.length})
            </button>
          )}
          {quiz.length > 0 && (
            <button
              type="button"
              onClick={() => setTab('quiz')}
              className={`px-4 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === 'quiz' ? 'bg-[#EFEFEF] text-[#080808] rounded-md' : 'text-[#858585] hover:text-[#EFEFEF] rounded-md'
              }`}
            >
              Quiz ({quiz.length})
            </button>
          )}
        </div>

        {tab === 'glossary' ? (
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-[#7A7A7A] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter..."
              className="w-full bg-[#0E0E0E] border border-[#242424] rounded-md pl-9 pr-3 py-2 text-xs text-[#EFEFEF] placeholder-[#7A7A7A] focus:outline-none focus:border-[#555555]"
            />
          </div>
        ) : (
          <div className="flex items-center gap-4 text-xs font-sans tabular-nums text-[#B5B5B5]">
            <span>
              {correctCount}/{answeredCount}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1.5 text-[#858585] hover:text-[#EFEFEF] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        )}
      </div>

      {tab === 'glossary' ? (
        <dl className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
          {filteredTerms.length === 0 ? (
            <div className="py-14 text-center text-sm text-[#858585]">
              No matching terms.
            </div>
          ) : (
            filteredTerms.map((entry) => {
              const ch = getChapterByNumber(entry.chapterNumber);
              return (
                <div
                  key={entry.term}
                  className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline"
                >
                  <dt className="lg:col-span-3 font-sans tracking-tight text-lg text-[#EFEFEF]">{entry.term}</dt>
                  <dd className="lg:col-span-7 text-sm text-[#B0B0B0] leading-relaxed">
                    <MathText text={entry.definition} />
                  </dd>
                  <div className="lg:col-span-2 flex lg:justify-end">
                    {ch ? (
                      <button
                        type="button"
                        onClick={() => onOpenChapter(ch.id)}
                        className="inline-flex items-center gap-1 text-xs font-sans tabular-nums text-[#858585] hover:text-[#EFEFEF] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Ch. {entry.chapterNumber}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    ) : (
                      <span className="text-xs font-sans text-[#858585]">{entry.domain}</span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </dl>
      ) : (
        <div className="space-y-10 max-w-3xl">
          {quiz.map((q, idx) => {
            const picked = answers[q.id];
            const isAnswered = picked !== undefined;
            return (
              <div key={q.id} className="pb-10 border-b border-[#1E1E1E] space-y-5">
                <div className="flex items-center justify-between text-xs font-sans tabular-nums text-[#858585]">
                  <span>
                    {String(idx + 1).padStart(2, '0')} · {q.domain}
                  </span>
                  <span>Ch. {q.chapterNumber}</span>
                </div>

                <h2 className="font-sans tracking-tight text-xl sm:text-2xl text-[#EFEFEF] leading-snug">
                  <MathText text={q.prompt} />
                </h2>

                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const isCorrect = oIdx === q.correctIndex;
                    const isChosen = picked === oIdx;

                    let rowStyle =
                      'border-[#242424] bg-[#0B0B0B] text-[#CFCFCF] hover:border-[#4A4A4A] hover:text-[#EFEFEF]';

                    if (isAnswered) {
                      if (isCorrect) {
                        rowStyle = 'border-[#EFEFEF] bg-[#1A1A1A] text-[#EFEFEF]';
                      } else if (isChosen) {
                        rowStyle = 'border-[#444444] bg-[#111111] text-[#858585]';
                      } else {
                        rowStyle = 'border-[#1C1C1C] bg-[#090909] text-[#7A7A7A]';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`w-full text-left px-4 py-3.5 border text-sm flex items-start justify-between gap-4 transition-colors ${rowStyle} ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span className="leading-relaxed"><MathText text={opt} /></span>
                        {isAnswered && isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-sans shrink-0 text-[#EFEFEF] mt-0.5">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Correct
                          </span>
                        )}
                        {isAnswered && isChosen && !isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-sans shrink-0 text-[#858585] mt-0.5">
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                            Selected
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="text-sm text-[#B5B5B5] leading-relaxed pt-2">
                    <span className="font-sans text-xs text-[#EFEFEF] mr-2">Explanation:</span>
                    <MathText text={q.explanation} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
