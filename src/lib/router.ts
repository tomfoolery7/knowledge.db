import { getDisciplineById } from '../data/knowledgeMap';
import { hasModule } from '../data/modules';
import type { AppView, ModuleSection } from '../data/types';

export interface RouteState {
  view: AppView;
  disciplineId?: string;
  section?: ModuleSection;
  chapterId?: string;
  modelId?: string;
}

const VALID_SECTIONS: Set<string> = new Set([
  'overview',
  'atlas',
  'chapter',
  'models',
  'index',
  'history',
  'glossary',
]);

/**
 * Parse hash routes compatible with GitHub Pages static hosting:
 * #/
 * #/stack
 * #/d/:disciplineId
 * #/d/:disciplineId/:section
 * #/d/:disciplineId/chapter/:chapterId
 * #/d/:disciplineId/models/:modelId
 */
export function parseHashRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { view: 'home' };
  }

  const parts = cleaned.split('/').map((segment) => decodeURIComponent(segment));

  if (parts[0] === 'stack') {
    return { view: 'stack' };
  }

  if (parts[0] === 'd' && parts[1]) {
    const disciplineId = parts[1];
    if (!getDisciplineById(disciplineId)) {
      return { view: 'home' };
    }

    if (!hasModule(disciplineId)) {
      return { view: 'discipline', disciplineId };
    }

    const rawSection = parts[2];
    if (!rawSection || !VALID_SECTIONS.has(rawSection)) {
      return { view: 'module', disciplineId, section: 'overview' };
    }

    const section = rawSection as ModuleSection;
    if (section === 'chapter' && parts[3]) {
      return { view: 'module', disciplineId, section: 'chapter', chapterId: parts[3] };
    }
    if (section === 'models' && parts[3]) {
      return { view: 'module', disciplineId, section: 'models', modelId: parts[3] };
    }

    return { view: 'module', disciplineId, section };
  }

  return { view: 'home' };
}

export function buildHashRoute(route: RouteState): string {
  if (route.view === 'home') return '#/';
  if (route.view === 'stack') return '#/stack';
  if (route.view === 'discipline' && route.disciplineId) {
    return `#/d/${encodeURIComponent(route.disciplineId)}`;
  }
  if (route.view === 'module' && route.disciplineId) {
    const base = `#/d/${encodeURIComponent(route.disciplineId)}`;
    const section = route.section ?? 'overview';
    if (section === 'overview') return base;
    if (section === 'chapter' && route.chapterId) {
      return `${base}/chapter/${encodeURIComponent(route.chapterId)}`;
    }
    if (section === 'models' && route.modelId) {
      return `${base}/models/${encodeURIComponent(route.modelId)}`;
    }
    return `${base}/${section}`;
  }
  return '#/';
}
