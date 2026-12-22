import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getDisciplineById, getPillarById } from '../data/knowledgeMap';
import type { DisciplineNode } from '../data/types';

interface DisciplineViewProps {
  discipline: DisciplineNode;
  onOpenDiscipline: (id: string) => void;
  onBackToIndex: () => void;
}

export function DisciplineView({
  discipline,
  onOpenDiscipline,
  onBackToIndex,
}: DisciplineViewProps) {
  const pillar = getPillarById(discipline.pillarId);

  return (
    <article className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 lg:py-14 space-y-12">
      <button
        type="button"
        onClick={onBackToIndex}
        className="inline-flex items-center gap-2 text-xs text-[#858585] hover:text-[#EFEFEF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Index</span>
      </button>

      <header className="pb-8 border-b border-[#1E1E1E] space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#858585] tabular-nums">
          <span>{discipline.code}</span>
          <span aria-hidden="true">·</span>
          <span>{pillar?.title}</span>
          <span aria-hidden="true">·</span>
          <span>Mapped</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold text-[#EFEFEF] tracking-tight">
          {discipline.name}
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-10">
          <section className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-[#1E1E1E] pb-3">
              <h2 className="text-lg font-semibold text-[#EFEFEF]">Sub-Disciplines</h2>
              <span className="text-xs text-[#7A7A7A] tabular-nums">
                {discipline.subDisciplines.length}
              </span>
            </div>

            <ul className="divide-y divide-[#1A1A1A] border-b border-[#1E1E1E]">
              {discipline.subDisciplines.map((sub, idx) => (
                <li key={sub.name} className="py-4 flex items-baseline gap-4">
                  <span className="text-xs text-[#7A7A7A] tabular-nums shrink-0">
                    {discipline.code}.{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[#EFEFEF]">{sub.name}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-[#EFEFEF] border-b border-[#1E1E1E] pb-3">
              Core Concepts
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1E1E1E] border border-[#1E1E1E] rounded-lg overflow-hidden">
              {discipline.canonicalConcepts.map((concept) => (
                <li key={concept} className="bg-[#0A0A0A] px-4 py-3 text-sm text-[#CFCFCF]">
                  {concept}
                </li>
              ))}
            </ul>
          </section>

          {discipline.plannedChapters && discipline.plannedChapters.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#1E1E1E] pb-3">
                <h2 className="text-lg font-semibold text-[#EFEFEF]">Planned Chapters</h2>
                <span className="text-xs text-[#7A7A7A] tabular-nums">
                  {discipline.plannedChapters.length}
                </span>
              </div>

              <ol className="divide-y divide-[#1A1A1A] border-b border-[#1E1E1E]">
                {discipline.plannedChapters.map((title, idx) => (
                  <li key={title} className="py-3.5 flex items-baseline gap-4">
                    <span className="text-xs text-[#7A7A7A] tabular-nums shrink-0 w-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-[#CFCFCF]">{title}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4 lg:pl-8 lg:border-l border-[#1A1A1A] space-y-8 lg:sticky lg:top-20">
          <div className="space-y-3">
            <h2 className="text-xs text-[#858585]">Upstream</h2>
            {discipline.upstreamIds.length === 0 ? (
              <p className="text-xs text-[#7A7A7A]">None</p>
            ) : (
              <ul className="space-y-1.5">
                {discipline.upstreamIds.map((id) => {
                  const u = getDisciplineById(id);
                  if (!u) return null;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => onOpenDiscipline(u.id)}
                        className="w-full text-left flex items-center justify-between text-sm text-[#B5B5B5] hover:text-[#EFEFEF] transition-colors cursor-pointer py-1"
                      >
                        <span>
                          <span className="text-xs text-[#7A7A7A] mr-2 tabular-nums">{u.code}</span>
                          {u.name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="pt-6 border-t border-[#1A1A1A] space-y-3">
            <h2 className="text-xs text-[#858585]">Downstream</h2>
            {discipline.downstreamIds.length === 0 ? (
              <p className="text-xs text-[#7A7A7A]">None</p>
            ) : (
              <ul className="space-y-1.5">
                {discipline.downstreamIds.map((id) => {
                  const down = getDisciplineById(id);
                  if (!down) return null;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => onOpenDiscipline(down.id)}
                        className="w-full text-left flex items-center justify-between text-sm text-[#B5B5B5] hover:text-[#EFEFEF] transition-colors cursor-pointer py-1"
                      >
                        <span>
                          <span className="text-xs text-[#7A7A7A] mr-2 tabular-nums">{down.code}</span>
                          {down.name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
