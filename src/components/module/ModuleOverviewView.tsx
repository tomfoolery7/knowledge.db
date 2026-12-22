import { ArrowRight, Check } from 'lucide-react';
import type { DisciplineModuleContent, DisciplineNode, ModuleSection } from '../../data/types';

interface ModuleOverviewViewProps {
  discipline: DisciplineNode;
  module: DisciplineModuleContent;
  readIds: string[];
  onOpenChapter: (chapterId: string) => void;
  onSelectSection: (section: ModuleSection) => void;
  onOpenModel: (modelId: string) => void;
}

export function ModuleOverviewView({
  discipline,
  module,
  readIds,
  onOpenChapter,
  onSelectSection,
  onOpenModel,
}: ModuleOverviewViewProps) {
  const completedCount = readIds.length;
  const firstUnread = module.chapters.find((c) => !readIds.includes(c.id)) ?? module.chapters[0];

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 lg:py-12 space-y-12">
      {/* Compact Titles-Only Module Header */}
      <section className="pb-8 border-b border-[#1E1E1E] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs text-[#858585] tabular-nums">
            {discipline.code} · {module.chapters.length} Chapters · {module.models.length} Models · {completedCount}/{module.chapters.length} Read
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#EFEFEF] tracking-tight">
            {discipline.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {firstUnread && (
            <button
              type="button"
              onClick={() => onOpenChapter(firstUnread.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#EFEFEF] text-[#080808] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {completedCount > 0 ? `Continue ${firstUnread.number}` : 'Start Chapter 01'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          {module.models.length > 0 && (
            <button
              type="button"
              onClick={() => onSelectSection('models')}
              className="px-4 py-2.5 text-xs font-medium border border-[#2F2F2F] text-[#EFEFEF] rounded-md hover:border-[#EFEFEF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Models ({module.models.length})
            </button>
          )}
        </div>
      </section>

      {/* Chapters Grouped by Part — Titles Only */}
      <section className="space-y-10">
        {module.parts.map((part, partIdx) => {
          const group = module.chapters.filter((c) => c.part === part);
          if (group.length === 0) return null;
          return (
            <div key={part} className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="text-base font-semibold text-[#EFEFEF] tabular-nums">
                  {String(partIdx + 1).padStart(2, '0')} · {part}
                </h2>
                <span className="text-xs text-[#7A7A7A] tabular-nums">{group.length}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#1E1E1E]">
                {group.map((chapter) => {
                  const isRead = readIds.includes(chapter.id);
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => onOpenChapter(chapter.id)}
                      className="text-left p-5 border-r border-b border-[#1E1E1E] hover:bg-[#0F0F0F] transition-colors cursor-pointer group flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="text-[11px] text-[#7A7A7A] tabular-nums">
                          {chapter.number} · {chapter.domain}
                        </div>
                        <h3 className="text-sm font-medium text-[#EFEFEF] group-hover:text-white truncate">
                          {chapter.title}
                        </h3>
                      </div>

                      {isRead ? (
                        <Check className="w-3.5 h-3.5 text-[#EFEFEF] shrink-0" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-[#7A7A7A] group-hover:text-[#EFEFEF] shrink-0 transition-colors" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Models List — Titles Only */}
      {module.models.length > 0 && (
        <section className="pt-8 border-t border-[#1E1E1E] space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-semibold text-[#EFEFEF]">Models</h2>
            <button
              type="button"
              onClick={() => onSelectSection('models')}
              className="text-xs text-[#9A9A9A] hover:text-[#EFEFEF] transition-colors cursor-pointer"
            >
              Open all →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#1E1E1E]">
            {module.models.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onOpenModel(m.id)}
                className="text-left p-4 border-r border-b border-[#1E1E1E] hover:bg-[#0F0F0F] transition-colors cursor-pointer group"
              >
                <div className="text-[11px] text-[#7A7A7A] tabular-nums">{m.chapterRef}</div>
                <div className="text-sm font-medium text-[#EFEFEF] group-hover:text-white mt-0.5 truncate">
                  {m.label}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
