import { ArrowRight, ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DISCIPLINES, PILLARS, getDisciplinesByPillar } from '../data/knowledgeMap';
import { hasModule } from '../data/modules';
import { StackDiagram } from './StackDiagram';

interface KnowledgeHomeProps {
  onOpenDiscipline: (disciplineId: string) => void;
  onNavigateStack: () => void;
}

export function KnowledgeHome({
  onOpenDiscipline,
  onNavigateStack,
}: KnowledgeHomeProps) {
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('');

  const q = query.trim().toLowerCase();

  const matchesDiscipline = (d: (typeof DISCIPLINES)[number]) => {
    if (!q) return true;
    return (
      d.name.toLowerCase().includes(q) ||
      d.code.toLowerCase().includes(q) ||
      d.subDisciplines.some((s) => s.name.toLowerCase().includes(q)) ||
      d.canonicalConcepts.some((c) => c.toLowerCase().includes(q))
    );
  };

  const visibleCount = useMemo(
    () => DISCIPLINES.filter(matchesDiscipline).length,
    [q]
  );

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-8 lg:py-10 space-y-10">
      {/* Compact Header & Controls */}
      <section className="space-y-5 pb-6 border-b border-[#1E1E1E]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#EFEFEF] tracking-tight">
            Knowledge Index
          </h1>

          <div className="flex items-center gap-2.5 text-xs text-[#858585] tabular-nums">
            <span>{PILLARS.length} Pillars</span>
            <span aria-hidden="true">·</span>
            <span>{DISCIPLINES.length} Disciplines</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-3.5 h-3.5 text-[#7A7A7A] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter titles..."
              aria-label="Filter disciplines and sub-fields"
              className="w-full bg-[#0E0E0E] border border-[#242424] rounded-md pl-9 pr-9 py-2 text-sm text-[#EFEFEF] placeholder-[#7A7A7A] focus:outline-none focus:border-[#555555] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 rounded text-[#7A7A7A] hover:text-[#EFEFEF] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                aria-label="Clear filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {q && (
            <span className="text-xs text-[#858585] tabular-nums whitespace-nowrap">
              {visibleCount} shown
            </span>
          )}
        </div>
      </section>

      {/* Four Equal Pillar Columns — Titles Only */}
      <section aria-label="Four Pillars">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
          {PILLARS.map((pillar) => {
            const list = getDisciplinesByPillar(pillar.id).filter(matchesDiscipline);

            return (
              <div
                key={pillar.id}
                id={`pillar-${pillar.id}`}
                className="border border-[#222222] rounded-lg overflow-hidden bg-[#0A0A0A] flex flex-col"
              >
                <div className="p-5 border-b border-[#222222] bg-[#0F0F0F]">
                  <div className="text-xs text-[#858585] tabular-nums mb-1">
                    {pillar.number}
                  </div>
                  <h2 className="text-base font-semibold text-[#EFEFEF] tracking-tight">
                    {pillar.title}
                  </h2>
                </div>

                <div className="divide-y divide-[#1A1A1A] flex-1">
                  {list.length === 0 ? (
                    <div className="p-5 text-xs text-[#7A7A7A]">None</div>
                  ) : (
                    list.map((disc) => {
                      const isLive = hasModule(disc.id);
                      const isExpanded = Boolean(q) || expandedId === disc.id;
                      const subs = q
                        ? disc.subDisciplines.filter((s) =>
                            s.name.toLowerCase().includes(q)
                          )
                        : disc.subDisciplines;
                      const visibleSubs = subs.length > 0 ? subs : disc.subDisciplines;

                      return (
                        <div
                          key={disc.id}
                          className={isLive ? 'bg-[#121212]' : 'bg-transparent'}
                        >
                          <div className="p-4 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => onOpenDiscipline(disc.id)}
                              className="flex-1 min-w-0 text-left group cursor-pointer"
                            >
                              <div className="flex items-center gap-2 text-[11px] tabular-nums mb-0.5">
                                <span className="text-[#858585]">{disc.code}</span>
                              </div>
                              <div className="text-sm font-medium text-[#EFEFEF] group-hover:text-white truncate">
                                {disc.name}
                              </div>
                            </button>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedId(expandedId === disc.id ? '' : disc.id)
                                }
                                className="p-1.5 rounded-md text-[#858585] hover:text-[#EFEFEF] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
                                aria-label={`Toggle ${disc.name} branches`}
                                aria-expanded={isExpanded}
                              >
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                    isExpanded ? 'rotate-180 text-[#EFEFEF]' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>

                              <button
                                type="button"
                                onClick={() => onOpenDiscipline(disc.id)}
                                className="p-1.5 rounded-md text-[#858585] hover:text-[#EFEFEF] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
                                aria-label={`Open ${disc.name}`}
                              >
                                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          {isExpanded && (
                            <ul className="px-4 pb-4 pt-2 border-t border-[#1D1D1D] bg-[#0C0C0C] space-y-1.5">
                              {visibleSubs.map((sub) => (
                                <li
                                  key={sub.name}
                                  className="text-xs text-[#B5B5B5] leading-snug"
                                >
                                  {sub.name}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dependency Stack */}
      <section className="pt-8 border-t border-[#1E1E1E] space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-[#EFEFEF] tracking-tight">
            Dependency Stack
          </h2>
          <button
            type="button"
            onClick={onNavigateStack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B5B5B5] hover:text-[#EFEFEF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Expand</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <StackDiagram onOpenDiscipline={onOpenDiscipline} />
      </section>
    </div>
  );
}
