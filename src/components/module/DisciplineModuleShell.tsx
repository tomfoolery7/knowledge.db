import { ArrowLeft } from 'lucide-react';
import { getPillarById } from '../../data/knowledgeMap';
import type { Chapter, DisciplineModuleContent, DisciplineNode, ModuleSection } from '../../data/types';
import { AtlasView } from './AtlasView';
import { ChapterView } from './ChapterView';
import { GlossaryQuizView } from './GlossaryQuizView';
import { HistoryView } from './HistoryView';
import { IndexView } from './IndexView';
import { ModelsView } from './ModelsView';
import { ModuleOverviewView } from './ModuleOverviewView';

interface DisciplineModuleShellProps {
  discipline: DisciplineNode;
  module: DisciplineModuleContent;
  section: ModuleSection;
  activeChapter: Chapter;
  activeModelId: string;
  readIds: string[];
  bookmarkedIds: string[];
  onBackToKnowledge: () => void;
  onSelectSection: (section: ModuleSection) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenDiscipline?: (disciplineId: string) => void;
  onSelectModel: (modelId: string) => void;
  onToggleRead: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
}

export function DisciplineModuleShell({
  discipline,
  module,
  section,
  activeChapter,
  activeModelId,
  readIds,
  bookmarkedIds,
  onBackToKnowledge,
  onSelectSection,
  onOpenChapter,
  onOpenDiscipline,
  onSelectModel,
  onToggleRead,
  onToggleBookmark,
}: DisciplineModuleShellProps) {
  const pillar = getPillarById(discipline.pillarId);
  const catalogTotal = module.catalogs.reduce((sum, c) => sum + c.entries.length, 0);

  const tabs: { id: ModuleSection; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'atlas', label: `Chapters (${module.chapters.length})` },
    ...(module.models.length > 0 ? [{ id: 'models' as ModuleSection, label: `Models (${module.models.length})` }] : []),
    ...(module.catalogs.length > 0 ? [{ id: 'index' as ModuleSection, label: `Index (${catalogTotal})` }] : []),
    ...(module.timeline.length > 0 || module.schools.length > 0
      ? [{ id: 'history' as ModuleSection, label: `History (${module.timeline.length})` }]
      : []),
    ...(module.glossary.length > 0 || module.quiz.length > 0
      ? [{ id: 'glossary' as ModuleSection, label: `Glossary (${module.glossary.length})` }]
      : []),
  ];

  return (
    <div>
      <div className="border-b border-[#1A1A1A] bg-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-[#858585] whitespace-nowrap tabular-nums">
            <button
              type="button"
              onClick={onBackToKnowledge}
              className="inline-flex items-center gap-1.5 hover:text-[#EFEFEF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" aria-hidden="true" />
              <span>{pillar ? `${pillar.number} ${pillar.title}` : 'Index'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#EFEFEF] font-medium">
              {discipline.code} {discipline.name}
            </span>
          </div>

          <div className="overflow-x-auto pb-0.5">
            <div className="inline-flex items-center gap-5 text-xs">
              {tabs.map((tab) => {
                const isActive =
                  section === tab.id || (section === 'chapter' && tab.id === 'atlas');
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectSection(tab.id)}
                    className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b tabular-nums ${
                      isActive
                        ? 'text-[#EFEFEF] border-[#EFEFEF] font-medium'
                        : 'text-[#858585] border-transparent hover:text-[#EFEFEF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {section === 'overview' && (
        <ModuleOverviewView
          discipline={discipline}
          module={module}
          readIds={readIds}
          onOpenChapter={onOpenChapter}
          onSelectSection={onSelectSection}
          onOpenModel={(modelId) => {
            onSelectModel(modelId);
            onSelectSection('models');
          }}
        />
      )}

      {section === 'atlas' && (
        <AtlasView
          chapters={module.chapters}
          parts={module.parts}
          readIds={readIds}
          bookmarkedIds={bookmarkedIds}
          onOpenChapter={onOpenChapter}
          onToggleBookmark={onToggleBookmark}
        />
      )}

      {section === 'chapter' && (
        <ChapterView
          discipline={discipline}
          chapters={module.chapters}
          models={module.models}
          glossary={module.glossary}
          quiz={module.quiz}
          chapter={activeChapter}
          isRead={readIds.includes(activeChapter.id)}
          isBookmarked={bookmarkedIds.includes(activeChapter.id)}
          onToggleRead={() => onToggleRead(activeChapter.id)}
          onToggleBookmark={() => onToggleBookmark(activeChapter.id)}
          onOpenChapter={onOpenChapter}
          onOpenDiscipline={onOpenDiscipline}
          onBackToAtlas={() => onSelectSection('atlas')}
          onOpenModel={(modelId) => {
            onSelectModel(modelId);
            onSelectSection('models');
          }}
        />
      )}

      {section === 'models' && (
        <ModelsView
          models={module.models}
          activeModelId={activeModelId}
          onSelectModel={onSelectModel}
        />
      )}

      {section === 'index' && (
        <IndexView
          catalogs={module.catalogs}
          chapters={module.chapters}
          disclaimer={module.catalogDisclaimer}
          onOpenChapter={onOpenChapter}
        />
      )}

      {section === 'history' && (
        <HistoryView timeline={module.timeline} schools={module.schools} />
      )}

      {section === 'glossary' && (
        <GlossaryQuizView
          glossary={module.glossary}
          quiz={module.quiz}
          chapters={module.chapters}
          onOpenChapter={onOpenChapter}
        />
      )}
    </div>
  );
}
