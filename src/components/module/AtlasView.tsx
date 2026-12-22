import { ArrowRight, Bookmark, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Chapter } from '../../data/types';

interface AtlasViewProps {
  chapters: Chapter[];
  parts: string[];
  readIds: string[];
  bookmarkedIds: string[];
  onOpenChapter: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
}

type StatusFilter = 'all' | 'unread' | 'completed' | 'bookmarked';

export function AtlasView({
  chapters,
  parts,
  readIds,
  bookmarkedIds,
  onOpenChapter,
  onToggleBookmark,
}: AtlasViewProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [partFilter, setPartFilter] = useState<string>('All');

  const filtered = useMemo(() => {
    return chapters.filter((c) => {
      if (partFilter !== 'All' && c.part !== partFilter) return false;
      if (statusFilter === 'unread') return !readIds.includes(c.id);
      if (statusFilter === 'completed') return readIds.includes(c.id);
      if (statusFilter === 'bookmarked') return bookmarkedIds.includes(c.id);
      return true;
    });
  }, [chapters, statusFilter, partFilter, readIds, bookmarkedIds]);

  const progressPct = chapters.length > 0 ? Math.round((readIds.length / chapters.length) * 100) : 0;

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-16 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#1E1E1E]">
        <div className="lg:col-span-7">
          <h1 className="font-sans tracking-tight text-3xl sm:text-4xl text-[#EFEFEF] font-medium">
            Chapters
          </h1>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex justify-between text-xs font-sans tabular-nums text-[#858585]">
            <span>Progress</span>
            <span className="text-[#B5B5B5]">
              {readIds.length}/{chapters.length} · {progressPct}%
            </span>
          </div>
          <div className="h-[2px] w-full bg-[#1F1F1F]">
            <div
              className="h-full bg-[#EFEFEF] transition-[transform] duration-300 origin-left"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1 rounded-lg">
            {(
              [
                { id: 'all', label: `All (${chapters.length})` },
                { id: 'unread', label: `Unread (${chapters.length - readIds.length})` },
                { id: 'completed', label: `Completed (${readIds.length})` },
                { id: 'bookmarked', label: `Saved (${bookmarkedIds.length})` },
              ] as { id: StatusFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-[#EFEFEF] text-[#080808] rounded-md'
                    : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {parts.length > 0 && (
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex items-center gap-1 border-b border-[#1E1E1E]">
              {['All', ...parts].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPartFilter(p)}
                  className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b ${
                    partFilter === p
                      ? 'text-[#EFEFEF] border-[#EFEFEF]'
                      : 'text-[#7A7A7A] border-transparent hover:text-[#CFCFCF]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Hairline chapter rows */}
      <div className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#858585]">
            No matching chapters.
          </div>
        ) : (
          filtered.map((chapter) => {
            const isRead = readIds.includes(chapter.id);
            const isSaved = bookmarkedIds.includes(chapter.id);
            return (
              <div
                key={chapter.id}
                className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#0C0C0C] px-3 -mx-3 transition-colors group"
              >
                <div className="lg:col-span-3 flex items-center gap-2 text-xs font-sans tabular-nums text-[#858585]">
                  <span className="text-[#B5B5B5]">{chapter.number}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{chapter.domain}</span>
                </div>

                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="text-left cursor-pointer"
                  >
                    <h2 className="font-sans tracking-tight text-xl text-[#EFEFEF] group-hover:text-white transition-colors font-medium">
                      {chapter.title}
                    </h2>
                  </button>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end items-center gap-3">
                  <span className="text-xs font-sans tabular-nums text-[#7A7A7A] mr-1 hidden sm:inline">
                    {chapter.readTime}
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(chapter.id)}
                    className={`p-2 border transition-colors cursor-pointer ${
                      isSaved
                        ? 'border-[#EFEFEF] text-[#EFEFEF] bg-[#161616]'
                        : 'border-[#242424] text-[#858585] hover:text-[#EFEFEF] hover:border-[#444444]'
                    }`}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark chapter'}
                  >
                    <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#333333] text-[#EFEFEF] rounded-md hover:bg-[#EFEFEF] hover:text-[#080808] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isRead ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Review</span>
                      </>
                    ) : (
                      <>
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
