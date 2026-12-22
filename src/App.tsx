/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { DisciplineView } from './components/DisciplineView';
import { Header } from './components/Header';
import { KnowledgeHome } from './components/KnowledgeHome';
import { DisciplineModuleShell } from './components/module/DisciplineModuleShell';
import { SearchModal } from './components/SearchModal';
import { StackDiagram } from './components/StackDiagram';
import { DISCIPLINES, getDisciplineById } from './data/knowledgeMap';
import {
  getAllManifests,
  getCachedModule,
  hasModule,
  loadModule,
} from './data/modules';
import type { AppView, DisciplineModuleContent, ModuleSection } from './data/types';
import { buildHashRoute, parseHashRoute, type RouteState } from './lib/router';

const STORAGE_READ_MAP = 'knowledge_db_read_v1';
const STORAGE_BOOKMARK_MAP = 'knowledge_db_bookmarks_v1';
const LEGACY_READ_KEY = 'psyche_read_chapters_v1';
const LEGACY_BOOKMARK_KEY = 'psyche_bookmarked_chapters_v1';

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function loadScopedMap(key: string, legacyKey: string): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        const clean: Record<string, string[]> = {};
        for (const [k, v] of Object.entries(parsed)) {
          if (Array.isArray(v)) {
            clean[k] = v.filter((item): item is string => typeof item === 'string');
          }
        }
        return clean;
      }
    }
    const legacy = loadStringArray(legacyKey);
    const firstManifest = getAllManifests()[0];
    if (legacy.length > 0 && firstManifest) {
      return { [firstManifest.disciplineId]: legacy };
    }
    return {};
  } catch {
    return {};
  }
}

function syncHash(route: RouteState) {
  const nextHash = buildHashRoute(route);
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  }
}

export default function App() {
  const initialRoute = parseHashRoute(window.location.hash);
  const firstDisciplineId = getAllManifests()[0]?.disciplineId ?? DISCIPLINES[0].id;

  const [view, setView] = useState<AppView>(initialRoute.view);
  const [activeDisciplineId, setActiveDisciplineId] = useState<string>(
    initialRoute.disciplineId ?? firstDisciplineId
  );
  const [moduleSection, setModuleSection] = useState<ModuleSection>(
    initialRoute.section ?? 'overview'
  );
  const [activeChapterId, setActiveChapterId] = useState<string>(initialRoute.chapterId ?? '');
  const [activeModelId, setActiveModelId] = useState<string>(initialRoute.modelId ?? '');

  const [loadedModule, setLoadedModule] = useState<DisciplineModuleContent | null>(() =>
    initialRoute.view === 'module' && initialRoute.disciplineId
      ? getCachedModule(initialRoute.disciplineId) ?? null
      : null
  );
  const [moduleLoading, setModuleLoading] = useState<boolean>(false);
  const [moduleError, setModuleError] = useState<boolean>(false);
  const [reloadTick, setReloadTick] = useState<number>(0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [readMap, setReadMap] = useState<Record<string, string[]>>(() =>
    loadScopedMap(STORAGE_READ_MAP, LEGACY_READ_KEY)
  );
  const [bookmarkMap, setBookmarkMap] = useState<Record<string, string[]>>(() =>
    loadScopedMap(STORAGE_BOOKMARK_MAP, LEGACY_BOOKMARK_KEY)
  );
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setView(parsed.view);
      if (parsed.disciplineId) {
        setActiveDisciplineId(parsed.disciplineId);
      }
      if (parsed.section) {
        setModuleSection(parsed.section);
      }
      if (parsed.chapterId) {
        setActiveChapterId(parsed.chapterId);
      }
      if (parsed.modelId) {
        setActiveModelId(parsed.modelId);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (view !== 'module' || !hasModule(activeDisciplineId)) {
      setModuleLoading(false);
      setModuleError(false);
      return;
    }

    const cached = getCachedModule(activeDisciplineId);
    if (cached) {
      setLoadedModule(cached);
      setModuleLoading(false);
      setModuleError(false);
      setActiveChapterId((prev) =>
        cached.chapters.some((c) => c.id === prev) ? prev : cached.chapters[0]?.id ?? ''
      );
      setActiveModelId((prev) =>
        cached.models.some((m) => m.id === prev) ? prev : cached.models[0]?.id ?? ''
      );
      return;
    }

    let cancelled = false;
    setLoadedModule(null);
    setModuleLoading(true);
    setModuleError(false);

    loadModule(activeDisciplineId)
      .then((mod) => {
        if (cancelled) return;
        if (!mod) {
          setModuleError(true);
          setModuleLoading(false);
          return;
        }
        setLoadedModule(mod);
        setActiveChapterId((prev) =>
          mod.chapters.some((c) => c.id === prev) ? prev : mod.chapters[0]?.id ?? ''
        );
        setActiveModelId((prev) =>
          mod.models.some((m) => m.id === prev) ? prev : mod.models[0]?.id ?? ''
        );
        setModuleLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setModuleError(true);
        setModuleLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [view, activeDisciplineId, reloadTick]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_READ_MAP, JSON.stringify(readMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [readMap]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARK_MAP, JSON.stringify(bookmarkMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkMap]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    const isReadingChapter = view === 'module' && moduleSection === 'chapter' && Boolean(loadedModule);
    if (!isReadingChapter) {
      setScrollProgress(0);
      return;
    }
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [view, moduleSection, activeChapterId, loadedModule]);

  const applyRoute = useCallback((route: RouteState) => {
    setView(route.view);
    if (route.disciplineId) {
      setActiveDisciplineId(route.disciplineId);
    }
    if (route.section) {
      setModuleSection(route.section);
    }
    if (route.chapterId !== undefined) {
      setActiveChapterId(route.chapterId);
    }
    if (route.modelId !== undefined) {
      setActiveModelId(route.modelId);
    }
    syncHash(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigate = useCallback(
    (nextView: AppView) => {
      if (nextView === 'home' || nextView === 'stack') {
        applyRoute({ view: nextView });
      }
    },
    [applyRoute]
  );

  const openDiscipline = useCallback(
    (disciplineId: string) => {
      if (hasModule(disciplineId)) {
        applyRoute({ view: 'module', disciplineId, section: 'overview' });
      } else {
        applyRoute({ view: 'discipline', disciplineId });
      }
    },
    [applyRoute]
  );

  const openModuleTarget = useCallback(
    (disciplineId: string, section: ModuleSection, chapterId?: string, modelId?: string) => {
      if (!hasModule(disciplineId)) {
        applyRoute({ view: 'discipline', disciplineId });
        return;
      }
      applyRoute({
        view: 'module',
        disciplineId,
        section,
        chapterId: chapterId ?? (section === 'chapter' ? activeChapterId : undefined),
        modelId: modelId ?? (section === 'models' ? activeModelId : undefined),
      });
    },
    [applyRoute, activeChapterId, activeModelId]
  );

  const handleSelectModel = useCallback(
    (modelId: string) => {
      setActiveModelId(modelId);
      if (view === 'module' && moduleSection === 'models') {
        syncHash({ view: 'module', disciplineId: activeDisciplineId, section: 'models', modelId });
      }
    },
    [view, moduleSection, activeDisciplineId]
  );

  const toggleRead = useCallback(
    (chapterId: string) => {
      setReadMap((prev) => {
        const list = prev[activeDisciplineId] ?? [];
        const nextList = list.includes(chapterId)
          ? list.filter((id) => id !== chapterId)
          : [...list, chapterId];
        return { ...prev, [activeDisciplineId]: nextList };
      });
    },
    [activeDisciplineId]
  );

  const toggleBookmark = useCallback(
    (chapterId: string) => {
      setBookmarkMap((prev) => {
        const list = prev[activeDisciplineId] ?? [];
        const nextList = list.includes(chapterId)
          ? list.filter((id) => id !== chapterId)
          : [...list, chapterId];
        return { ...prev, [activeDisciplineId]: nextList };
      });
    },
    [activeDisciplineId]
  );

  const resetProgress = useCallback(() => {
    setReadMap({});
    setBookmarkMap({});
  }, []);

  const activeDiscipline = getDisciplineById(activeDisciplineId) ?? DISCIPLINES[0];
  const activeModule =
    loadedModule && loadedModule.disciplineId === activeDisciplineId ? loadedModule : null;
  const activeChapter =
    activeModule?.chapters.find((c) => c.id === activeChapterId) ?? activeModule?.chapters[0];
  const activeReadIds = readMap[activeDisciplineId] ?? [];
  const activeBookmarkedIds = bookmarkMap[activeDisciplineId] ?? [];
  const hasProgress =
    Object.values(readMap).some((ids) => ids.length > 0) ||
    Object.values(bookmarkMap).some((ids) => ids.length > 0);

  return (
    <div className="min-h-screen bg-[#080808] text-[#EFEFEF] flex flex-col">
      <Header
        currentView={view}
        activeDisciplineId={activeDisciplineId}
        onNavigate={navigate}
        onOpenDiscipline={openDiscipline}
        onOpenSearch={() => setSearchOpen(true)}
        onResetProgress={resetProgress}
        hasProgress={hasProgress}
        readingProgress={
          view === 'module' && moduleSection === 'chapter' && activeModule ? scrollProgress : null
        }
      />

      <main className="flex-1 pb-16">
        {view === 'home' && (
          <KnowledgeHome
            onOpenDiscipline={openDiscipline}
            onNavigateStack={() => navigate('stack')}
          />
        )}

        {view === 'stack' && (
          <StackDiagram onOpenDiscipline={openDiscipline} showFullPageHeader />
        )}

        {view === 'discipline' && (
          <DisciplineView
            discipline={activeDiscipline}
            onOpenDiscipline={openDiscipline}
            onBackToIndex={() => navigate('home')}
          />
        )}

        {view === 'module' && moduleLoading && (
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-20 text-sm text-[#858585]">
            Loading {activeDiscipline.name}...
          </div>
        )}

        {view === 'module' && moduleError && (
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-20 space-y-4">
            <p className="text-sm text-[#B5B5B5]">Failed to load {activeDiscipline.name}.</p>
            <button
              type="button"
              onClick={() => setReloadTick((n) => n + 1)}
              className="px-4 py-2 rounded-md text-xs font-medium bg-[#EFEFEF] text-[#080808] hover:bg-white transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {view === 'module' && !moduleLoading && !moduleError && activeModule && activeChapter && (
          <DisciplineModuleShell
            discipline={activeDiscipline}
            module={activeModule}
            section={moduleSection}
            activeChapter={activeChapter}
            activeModelId={activeModelId}
            readIds={activeReadIds}
            bookmarkedIds={activeBookmarkedIds}
            onBackToKnowledge={() => navigate('home')}
            onSelectSection={(section) => openModuleTarget(activeDisciplineId, section)}
            onOpenChapter={(chapterId) => openModuleTarget(activeDisciplineId, 'chapter', chapterId)}
            onOpenDiscipline={openDiscipline}
            onSelectModel={handleSelectModel}
            onToggleRead={toggleRead}
            onToggleBookmark={toggleBookmark}
          />
        )}
      </main>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenDiscipline={openDiscipline}
        onOpenModuleTarget={openModuleTarget}
      />
    </div>
  );
}
