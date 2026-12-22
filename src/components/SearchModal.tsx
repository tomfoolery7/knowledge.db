import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DISCIPLINES, getDisciplineById } from '../data/knowledgeMap';
import { getAllManifests, getLoadedModules, hasModule, loadModule } from '../data/modules';
import type { ModuleSection } from '../data/types';
import { MathText } from './MathText';

interface SearchResult {
  id: string;
  kind: string;
  title: string;
  meta: string;
  searchText: string;
  disciplineId: string;
  section?: ModuleSection;
  chapterId?: string;
  modelId?: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDiscipline: (disciplineId: string) => void;
  onOpenModuleTarget: (
    disciplineId: string,
    section: ModuleSection,
    chapterId?: string,
    modelId?: string
  ) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onOpenDiscipline,
  onOpenModuleTarget,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [loadTick, setLoadTick] = useState(0);
  const [isLoadingAll, setIsLoadingAll] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const manifests = useMemo(() => getAllManifests(), []);
  const loadedCount = getLoadedModules().length;
  const totalModuleCount = manifests.length;
  const isFullyLoaded = loadedCount >= totalModuleCount;

  const handleLoadAll = async () => {
    if (isLoadingAll || isFullyLoaded) return;
    setIsLoadingAll(true);
    try {
      await Promise.all(manifests.map((m) => loadModule(m.disciplineId)));
      setLoadTick((t) => t + 1);
    } finally {
      setIsLoadingAll(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Recomputes when modal opens so any newly lazy-loaded modules are indexed immediately.
  const allItems = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];
    const loadedModules = getLoadedModules();
    const loadedIds = new Set(loadedModules.map((m) => m.disciplineId));

    for (const d of DISCIPLINES) {
      items.push({
        id: `disc-${d.id}`,
        kind: 'Discipline',
        title: `${d.code} ${d.name}`,
        meta: hasModule(d.id) ? 'Complete' : 'Mapped',
        searchText: `${d.code} ${d.name} ${d.canonicalConcepts.join(' ')}`,
        disciplineId: d.id,
      });
      for (const sub of d.subDisciplines) {
        items.push({
          id: `sub-${d.id}-${sub.name}`,
          kind: 'Sub-Field',
          title: sub.name,
          meta: d.name,
          searchText: `${sub.name} ${d.name}`,
          disciplineId: d.id,
        });
      }
      if (!hasModule(d.id) && d.plannedChapters) {
        d.plannedChapters.forEach((title, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          items.push({
            id: `plan-${d.id}-${num}`,
            kind: `${d.name} · Planned Ch. ${num}`,
            title,
            meta: 'Mapped',
            searchText: `${title} ${d.name} planned chapter`,
            disciplineId: d.id,
          });
        });
      }
    }

    // Index lightweight manifests for unloaded modules so titles stay searchable with zero bloat.
    for (const manifest of getAllManifests()) {
      if (loadedIds.has(manifest.disciplineId)) continue;
      const discName = getDisciplineById(manifest.disciplineId)?.name ?? manifest.disciplineId;

      for (const ch of manifest.chapters) {
        items.push({
          id: `ch-${manifest.disciplineId}-${ch.id}`,
          kind: `${discName} · Ch. ${ch.number}`,
          title: ch.title,
          meta: ch.domain,
          searchText: `${ch.title} ${ch.domain} ${discName}`,
          disciplineId: manifest.disciplineId,
          section: 'chapter',
          chapterId: ch.id,
        });
      }
      for (const model of manifest.models) {
        items.push({
          id: `mod-${manifest.disciplineId}-${model.id}`,
          kind: `${discName} · Model`,
          title: model.label,
          meta: model.chapterRef,
          searchText: `${model.label} ${discName} ${model.chapterRef}`,
          disciplineId: manifest.disciplineId,
          section: 'models',
          modelId: model.id,
        });
      }
    }

    // Deep-index any modules already loaded into memory.
    for (const mod of loadedModules) {
      const discName = getDisciplineById(mod.disciplineId)?.name ?? mod.disciplineId;

      for (const ch of mod.chapters) {
        const guideText = ch.guide
          ? [
              ...ch.guide.fromScratch,
              ch.guide.analogy,
              ch.guide.workedExample.title,
              ch.guide.workedExample.setup,
              ...ch.guide.workedExample.steps,
              ch.guide.workedExample.result,
              ...ch.guide.deepDive,
              ch.guide.commonPitfall,
              ch.guide.frontier ?? '',
            ].join(' ')
          : '';
        items.push({
          id: `ch-${mod.disciplineId}-${ch.id}`,
          kind: `${discName} · Ch. ${ch.number}`,
          title: ch.title,
          meta: ch.domain,
          searchText: `${ch.title} ${ch.domain} ${ch.summary} ${ch.coreTerms.join(' ')} ${guideText}`,
          disciplineId: mod.disciplineId,
          section: 'chapter',
          chapterId: ch.id,
        });
      }

      for (const model of mod.models) {
        items.push({
          id: `mod-${mod.disciplineId}-${model.id}`,
          kind: `${discName} · Model`,
          title: model.label,
          meta: model.chapterRef,
          searchText: `${model.label} ${discName} ${model.chapterRef}`,
          disciplineId: mod.disciplineId,
          section: 'models',
          modelId: model.id,
        });
      }

      for (const cat of mod.catalogs) {
        for (const entry of cat.entries) {
          items.push({
            id: `cat-${mod.disciplineId}-${cat.id}-${entry.id}`,
            kind: `${discName} · ${cat.label}`,
            title: entry.name,
            meta: entry.group,
            searchText: `${entry.name} ${entry.group} ${entry.summary} ${entry.fields.map((f) => f.value).join(' ')}`,
            disciplineId: mod.disciplineId,
            section: 'index',
          });
        }
      }

      for (const g of mod.glossary) {
        items.push({
          id: `gloss-${mod.disciplineId}-${g.term}`,
          kind: `${discName} · Glossary`,
          title: g.term,
          meta: g.domain,
          searchText: `${g.term} ${g.definition} ${g.domain}`,
          disciplineId: mod.disciplineId,
          section: 'glossary',
        });
      }

      for (const h of mod.timeline) {
        items.push({
          id: `hist-${mod.disciplineId}-${h.year}-${h.title}`,
          kind: `${discName} · History`,
          title: `${h.year} — ${h.title}`,
          meta: h.figure,
          searchText: `${h.year} ${h.title} ${h.figure} ${h.school} ${h.significance}`,
          disciplineId: mod.disciplineId,
          section: 'history',
        });
      }

      for (const s of mod.schools) {
        items.push({
          id: `school-${mod.disciplineId}-${s.id}`,
          kind: `${discName} · School`,
          title: s.name,
          meta: s.era,
          searchText: `${s.name} ${s.era} ${s.corePremise} ${s.keyFigures}`,
          disciplineId: mod.disciplineId,
          section: 'history',
        });
      }
      for (const q of mod.quiz) {
        const ch = mod.chapters.find((c) => c.number === q.chapterNumber);
        items.push({
          id: `quiz-${mod.disciplineId}-${q.id}`,
          kind: `${discName} · Quiz`,
          title: q.prompt,
          meta: `Ch. ${q.chapterNumber}`,
          searchText: `${q.prompt} ${q.domain} ${q.explanation} ${q.options.join(' ')}`,
          disciplineId: mod.disciplineId,
          section: ch ? 'chapter' : 'glossary',
          chapterId: ch?.id,
        });
      }
    }

    return items;
  }, [isOpen, loadTick, manifests]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.filter((item) => item.kind === 'Discipline');
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q) ||
          item.searchText.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [allItems, query]);

  if (!isOpen) return null;

  const handleSelect = (item: SearchResult) => {
    if (item.section) {
      onOpenModuleTarget(item.disciplineId, item.section, item.chapterId, item.modelId);
    } else {
      onOpenDiscipline(item.disciplineId);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search knowledge.db"
    >
      <div
        className="w-full max-w-2xl bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg overflow-hidden shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#222222]">
          <Search className="w-4 h-4 text-[#858585] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full bg-transparent text-sm text-[#EFEFEF] placeholder-[#7A7A7A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#858585] hover:text-[#EFEFEF] hover:bg-[#191919] transition-colors cursor-pointer shrink-0"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#1A1A1A]">
          {filtered.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-[#858585]">
              No matches.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="w-full text-left px-5 py-3 flex items-center justify-between gap-4 hover:bg-[#141414] transition-colors cursor-pointer group"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[11px] text-[#858585] font-sans tabular-nums">
                    {item.kind} · {item.meta}
                  </div>
                  <div className="text-sm font-medium text-[#EFEFEF] truncate">
                    <MathText text={item.title} />
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#7A7A7A] group-hover:text-[#EFEFEF] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>

        <div className="px-5 py-2.5 border-t border-[#1D1D1D] flex items-center justify-between gap-4 text-xs text-[#858585] font-sans tabular-nums">
          <div className="flex items-center gap-3 min-w-0">
            <span>{allItems.length} indexed</span>
            <span className="text-[#4A4A4A]">·</span>
            <span>
              {loadedCount}/{totalModuleCount} full-text
            </span>
            {!isFullyLoaded && (
              <button
                type="button"
                onClick={handleLoadAll}
                disabled={isLoadingAll}
                className="text-[#B8B8B8] hover:text-[#EFEFEF] underline underline-offset-4 decoration-[#4A4A4A] hover:decoration-[#EFEFEF] transition-colors cursor-pointer disabled:opacity-50"
              >
                {isLoadingAll ? 'Loading…' : 'Load full archive'}
              </button>
            )}
          </div>
          <span>ESC</span>
        </div>
      </div>
    </div>
  );
}
