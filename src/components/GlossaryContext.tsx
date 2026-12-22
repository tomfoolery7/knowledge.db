import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { GlossaryEntry } from '../data/types';

export interface GlossaryLinkState {
  entries: GlossaryEntry[];
  /** Lookup map keyed by lowercase term -> entry */
  byTerm: Map<string, GlossaryEntry>;
  /** Precompiled case-insensitive regex matching glossary terms longest-first */
  pattern: RegExp | null;
  /** Currently active inline definition (null if closed) */
  activeTerm: string | null;
  onSelectTerm: (term: string | null) => void;
}

const GlossaryContext = createContext<GlossaryLinkState | null>(null);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface GlossaryProviderProps {
  entries: GlossaryEntry[];
  activeTerm: string | null;
  onSelectTerm: (term: string | null) => void;
  children: ReactNode;
}

export function GlossaryProvider({
  entries,
  activeTerm,
  onSelectTerm,
  children,
}: GlossaryProviderProps) {
  const value = useMemo<GlossaryLinkState>(() => {
    const byTerm = new Map<string, GlossaryEntry>();
    const validTerms: string[] = [];
    for (const e of entries) {
      const clean = e.term.trim();
      // Skip ultra-short tokens or terms with math/markdown syntax to prevent false hits.
      if (clean.length < 4 || /[$*`()]/.test(clean)) continue;
      const lower = clean.toLowerCase();
      if (byTerm.has(lower)) continue;
      byTerm.set(lower, e);
      validTerms.push(clean);
    }
    validTerms.sort((a, b) => b.length - a.length);
    const pattern =
      validTerms.length > 0
        ? new RegExp(`(?<![A-Za-z0-9])(${validTerms.map(escapeRegex).join('|')})(?![A-Za-z0-9])`, 'gi')
        : null;
    return { entries, byTerm, pattern, activeTerm, onSelectTerm };
  }, [entries, activeTerm, onSelectTerm]);

  return <GlossaryContext.Provider value={value}>{children}</GlossaryContext.Provider>;
}

export function useGlossaryContext(): GlossaryLinkState | null {
  return useContext(GlossaryContext);
}
