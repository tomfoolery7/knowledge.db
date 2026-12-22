import { Check, ChevronDown, Download, Loader2, Menu, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DISCIPLINES } from '../data/knowledgeMap';
import { hasModule } from '../data/modules';
import type { AppView } from '../data/types';
import { downloadOfflineWebsite, isOfflineBundle } from '../lib/exportOffline';

interface HeaderProps {
  currentView: AppView;
  activeDisciplineId: string;
  onNavigate: (view: AppView) => void;
  onOpenDiscipline: (disciplineId: string) => void;
  onOpenSearch: () => void;
  onResetProgress: () => void;
  hasProgress: boolean;
  readingProgress?: number | null;
}

export function Header({
  currentView,
  activeDisciplineId,
  onNavigate,
  onOpenDiscipline,
  onOpenSearch,
  onResetProgress,
  hasProgress,
  readingProgress,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const [exportState, setExportState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [exportProgress, setExportProgress] = useState<string>('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const showDownload = !isOfflineBundle();

  const handleDownloadSite = async () => {
    if (exportState === 'loading') return;
    setExportState('loading');
    setExportProgress('0%');
    try {
      await downloadOfflineWebsite(({ loaded, total }) => {
        setExportProgress(`${Math.round((loaded / total) * 100)}%`);
      });
      setExportState('done');
      setExportProgress('');
      window.setTimeout(() => setExportState('idle'), 3000);
    } catch {
      setExportState('error');
      setExportProgress('');
      window.setTimeout(() => setExportState('idle'), 3500);
    }
  };

  const completedDisciplines = DISCIPLINES.filter((d) => hasModule(d.id));
  const activeDiscipline =
    currentView === 'module'
      ? completedDisciplines.find((d) => d.id === activeDisciplineId)
      : undefined;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setModulesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModulesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleClick = (fn: () => void) => {
    fn();
    setMobileOpen(false);
    setModulesOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-sm border-b border-[#1E1E1E]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-14 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => handleClick(() => onNavigate('home'))}
          className="text-base font-semibold tracking-tight text-[#EFEFEF] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        >
          knowledge.db
        </button>

        <nav className="hidden md:flex items-center gap-7 text-sm" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => handleClick(() => onNavigate('home'))}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentView === 'home' || currentView === 'discipline'
                ? 'text-[#EFEFEF] font-medium'
                : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            Index
            {(currentView === 'home' || currentView === 'discipline') && (
              <span
                className="absolute left-0 right-0 -bottom-[17px] h-[1.5px] rounded-full bg-[#EFEFEF]"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleClick(() => onNavigate('stack'))}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentView === 'stack'
                ? 'text-[#EFEFEF] font-medium'
                : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            Stack
            {currentView === 'stack' && (
              <span
                className="absolute left-0 right-0 -bottom-[17px] h-[1.5px] rounded-full bg-[#EFEFEF]"
                aria-hidden="true"
              />
            )}
          </button>

          {completedDisciplines.length > 0 && (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setModulesOpen((prev) => !prev)}
                aria-expanded={modulesOpen}
                aria-haspopup="menu"
                className={`relative inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  currentView === 'module'
                    ? 'text-[#EFEFEF] font-medium'
                    : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                <span>
                  {activeDiscipline ? activeDiscipline.name : `Modules (${completedDisciplines.length})`}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${modulesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
                {currentView === 'module' && (
                  <span
                    className="absolute left-0 right-0 -bottom-[17px] h-[1.5px] rounded-full bg-[#EFEFEF]"
                    aria-hidden="true"
                  />
                )}
              </button>

              {modulesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-64 max-h-[65vh] overflow-y-auto bg-[#0D0D0D] border border-[#262626] rounded-lg divide-y divide-[#1A1A1A] shadow-xl shadow-black/50"
                >
                  {completedDisciplines.map((d) => {
                    const isCurrent = currentView === 'module' && activeDisciplineId === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleClick(() => onOpenDiscipline(d.id))}
                        className={`w-full text-left px-4 py-2.5 flex items-center gap-2.5 text-xs transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#EFEFEF] text-[#080808] font-medium'
                            : 'text-[#CFCFCF] hover:bg-[#161616] hover:text-white'
                        }`}
                      >
                        <span className={`tabular-nums ${isCurrent ? 'text-[#444444]' : 'text-[#858585]'}`}>
                          {d.code}
                        </span>
                        <span className="truncate">{d.name}</span>
                      </button>
                    );
                  })}
                  {hasProgress && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleClick(onResetProgress)}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#858585] hover:text-[#EFEFEF] hover:bg-[#161616] transition-colors cursor-pointer"
                    >
                      Clear progress
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium text-[#080808] bg-[#EFEFEF] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>

          {showDownload && (
            <button
              type="button"
              onClick={handleDownloadSite}
              disabled={exportState === 'loading'}
              title="Download complete offline website (HTML file for PC & mobile)"
              aria-label="Download offline website"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 disabled:cursor-wait ${
                exportState === 'done'
                  ? 'border-[#EFEFEF] bg-[#161616] text-[#EFEFEF]'
                  : exportState === 'error'
                    ? 'border-[#555555] bg-[#141414] text-[#D4D4D4]'
                    : 'border-[#2A2A2A] bg-[#0F0F0F] text-[#D8D8D8] hover:border-[#4A4A4A] hover:bg-[#161616] hover:text-[#EFEFEF]'
              }`}
            >
              {exportState === 'loading' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : exportState === 'done' ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline tabular-nums">
                {exportState === 'loading'
                  ? exportProgress || 'Saving...'
                  : exportState === 'done'
                    ? 'Saved'
                    : exportState === 'error'
                      ? 'Retry'
                      : 'Download'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-md text-[#B5B5B5] hover:text-[#EFEFEF] hover:bg-[#141414] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden border-t border-[#1E1E1E] bg-[#0B0B0B] px-6 py-3 flex flex-col divide-y divide-[#1A1A1A] max-h-[75vh] overflow-y-auto"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            onClick={() => handleClick(() => onNavigate('home'))}
            className={`py-3 text-left text-sm cursor-pointer transition-colors ${
              currentView === 'home' || currentView === 'discipline'
                ? 'text-[#EFEFEF] font-medium'
                : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            Index
          </button>
          <button
            type="button"
            onClick={() => handleClick(() => onNavigate('stack'))}
            className={`py-3 text-left text-sm cursor-pointer transition-colors ${
              currentView === 'stack' ? 'text-[#EFEFEF] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            Stack
          </button>
          {completedDisciplines.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => handleClick(() => onOpenDiscipline(d.id))}
              className={`py-3 text-left text-sm flex items-center gap-2.5 cursor-pointer transition-colors ${
                currentView === 'module' && activeDisciplineId === d.id
                  ? 'text-[#EFEFEF] font-medium'
                  : 'text-[#858585] hover:text-[#EFEFEF]'
              }`}
            >
              <span className="text-xs tabular-nums text-[#7A7A7A]">{d.code}</span>
              <span>{d.name}</span>
            </button>
          ))}
          {hasProgress && (
            <button
              type="button"
              onClick={() => handleClick(onResetProgress)}
              className="py-3 text-left text-sm text-[#858585] hover:text-[#EFEFEF] cursor-pointer transition-colors"
            >
              Clear progress
            </button>
          )}
        </nav>
      )}

      {typeof readingProgress === 'number' && (
        <div className="h-[1.5px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-[#EFEFEF] transition-[transform] duration-150 ease-out origin-left"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, readingProgress))})` }}
          />
        </div>
      )}
    </header>
  );
}
