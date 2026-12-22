import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Chapter, ReferenceCatalog } from '../../data/types';
import { MathText } from '../MathText';

interface IndexViewProps {
  catalogs: ReferenceCatalog[];
  chapters: Chapter[];
  disclaimer?: string;
  onOpenChapter: (chapterId: string) => void;
}

export function IndexView({ catalogs, chapters, disclaimer, onOpenChapter }: IndexViewProps) {
  const [activeCatalogId, setActiveCatalogId] = useState<string>(catalogs[0]?.id ?? '');
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string>(catalogs[0]?.entries[0]?.id ?? '');

  const activeCatalog = catalogs.find((c) => c.id === activeCatalogId) ?? catalogs[0];

  const getChapterByNumber = (num: string) => chapters.find((ch) => ch.number === num);

  const availableGroups = useMemo(() => {
    if (!activeCatalog) return [];
    if (activeCatalog.groups && activeCatalog.groups.length > 0) {
      return activeCatalog.groups;
    }
    return Array.from(new Set(activeCatalog.entries.map((e) => e.group)));
  }, [activeCatalog]);

  const filteredEntries = useMemo(() => {
    if (!activeCatalog) return [];
    const q = query.trim().toLowerCase();
    return activeCatalog.entries.filter((entry) => {
      if (groupFilter !== 'All' && entry.group !== groupFilter) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.fields.some((f) => f.value.toLowerCase().includes(q))
      );
    });
  }, [activeCatalog, groupFilter, query]);

  if (!activeCatalog) return null;

  const handleCatalogChange = (next: ReferenceCatalog) => {
    setActiveCatalogId(next.id);
    setQuery('');
    setGroupFilter('All');
    setExpandedId(next.entries[0]?.id ?? '');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-16 space-y-10">
      <div className="pb-8 border-b border-[#1E1E1E] flex items-baseline justify-between gap-4">
        <h1 className="font-sans tracking-tight text-3xl sm:text-4xl text-[#EFEFEF] font-medium">
          Index
        </h1>
        <span className="text-xs font-sans tabular-nums text-[#858585]">
          {catalogs.reduce((sum, c) => sum + c.entries.length, 0)}
        </span>
      </div>

      {/* Catalog switcher + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1 rounded-lg">
            {catalogs.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCatalogChange(cat)}
                className={`px-4 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCatalog.id === cat.id
                    ? 'bg-[#EFEFEF] text-[#080808] rounded-md'
                    : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                {cat.label} ({cat.entries.length})
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-3.5 h-3.5 text-[#7A7A7A] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter..."
            className="w-full bg-[#0E0E0E] border border-[#242424] rounded-md pl-9 pr-3 py-2 text-xs text-[#EFEFEF] placeholder-[#7A7A7A] focus:outline-none focus:border-[#555555]"
          />
        </div>
      </div>

      {/* Optional group sub-filters */}
      {availableGroups.length > 1 && activeCatalog.layout === 'accordion' && (
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex items-center gap-1 border-b border-[#1E1E1E]">
            {['All', ...availableGroups].map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setGroupFilter(group)}
                className={`px-3 py-2 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b ${
                  groupFilter === group
                    ? 'text-[#EFEFEF] border-[#EFEFEF]'
                    : 'text-[#7A7A7A] border-transparent hover:text-[#CFCFCF]'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Accordion Layout */}
      {activeCatalog.layout === 'accordion' ? (
        <div className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
          {filteredEntries.length === 0 ? (
            <div className="py-14 text-center text-sm text-[#858585]">No matching entries.</div>
          ) : (
            filteredEntries.map((entry) => {
              const isOpen = expandedId === entry.id;
              const relatedCh = getChapterByNumber(entry.relatedChapter);
              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : entry.id)}
                    className="w-full text-left py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline cursor-pointer hover:bg-[#0C0C0C] px-2 -mx-2 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="lg:col-span-3 flex items-center gap-2 text-xs font-sans tabular-nums text-[#858585]">
                      <span>{entry.group}</span>
                      <span aria-hidden="true">·</span>
                      <span>Ch. {entry.relatedChapter}</span>
                    </div>
                    <div className="lg:col-span-8 space-y-1">
                      <h2 className="font-sans tracking-tight text-xl text-[#EFEFEF] font-medium">
                        <MathText text={entry.name} />
                      </h2>
                      <p className="text-sm text-[#9A9A9A] leading-relaxed">
                        <MathText text={entry.summary} />
                      </p>
                    </div>
                    <div className="lg:col-span-1 flex lg:justify-end">
                      <ChevronDown
                        className={`w-4 h-4 text-[#7A7A7A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#EFEFEF]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-7 pt-2 px-2 -mx-2 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0B0B0B]">
                      <div className="lg:col-span-3 hidden lg:block" />
                      <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm leading-relaxed border-t border-[#1D1D1D] pt-5">
                        {entry.fields.map((field, idx) => (
                          <div key={field.label} className="space-y-1">
                            <p className="text-xs font-sans tabular-nums text-[#858585]">{field.label}</p>
                            <p
                              className={
                                idx === entry.fields.length - 1
                                  ? 'text-[#EFEFEF]'
                                  : idx === 0
                                    ? 'text-[#C8C8C8]'
                                    : 'text-[#B5B5B5]'
                              }
                            >
                              <MathText text={field.value} />
                            </p>
                          </div>
                        ))}
                        {relatedCh && (
                          <div className="md:col-span-3 pt-1">
                            <button
                              type="button"
                              onClick={() => onOpenChapter(relatedCh.id)}
                              className="inline-flex items-center gap-2 text-xs text-[#B5B5B5] hover:text-[#EFEFEF] transition-colors cursor-pointer"
                            >
                              <span>Ch. {relatedCh.number}: {relatedCh.title}</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#1E1E1E]">
          {filteredEntries.length === 0 ? (
            <div className="md:col-span-2 py-14 text-center text-sm text-[#858585] border-r border-b border-[#1E1E1E]">
              No matching entries.
            </div>
          ) : (
            filteredEntries.map((entry) => {
              const relatedCh = getChapterByNumber(entry.relatedChapter);
              return (
                <div
                  key={entry.id}
                  className="p-7 border-r border-b border-[#1E1E1E] bg-[#0B0B0B] flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="text-xs font-sans tabular-nums text-[#858585]">{entry.group}</div>
                    <h2 className="font-sans tracking-tight text-2xl text-[#EFEFEF] font-medium">
                      <MathText text={entry.name} />
                    </h2>
                    <p className="text-sm text-[#C8C8C8] leading-relaxed">
                      <MathText text={entry.summary} />
                    </p>
                  </div>

                  <dl className="space-y-3 pt-4 border-t border-[#1C1C1C] text-xs leading-relaxed">
                    {entry.fields.map((field, idx) => (
                      <div key={field.label}>
                        <dt className="font-sans text-[#7A7A7A] mb-0.5">{field.label}</dt>
                        <dd className={idx === 0 ? 'text-[#EFEFEF]' : 'text-[#9A9A9A]'}>
                          <MathText text={field.value} />
                        </dd>
                      </div>
                    ))}
                    {relatedCh && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenChapter(relatedCh.id)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#B5B5B5] hover:text-[#EFEFEF] transition-colors cursor-pointer"
                        >
                          <span>Ch. {relatedCh.number}: {relatedCh.title}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </dl>
                </div>
              );
            })
          )}
        </div>
      )}

      {disclaimer && (
        <p className="text-xs text-[#7A7A7A]">{disclaimer}</p>
      )}
    </div>
  );
}
