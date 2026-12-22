import type { ReactNode } from 'react';

export type AppView =
  | 'home'
  | 'stack'
  | 'discipline'
  | 'module';

export type ModuleSection =
  | 'overview'
  | 'atlas'
  | 'chapter'
  | 'models'
  | 'index'
  | 'history'
  | 'glossary';

export type PillarId = 'formal' | 'natural' | 'social' | 'humanities';

export interface SubDiscipline {
  name: string;
}

export interface DisciplineNode {
  id: string;
  code: string;
  pillarId: PillarId;
  name: string;
  subDisciplines: SubDiscipline[];
  upstreamIds: string[];
  downstreamIds: string[];
  canonicalConcepts: string[];
  stackTier: number;
  plannedChapters?: string[];
}

export interface Pillar {
  id: PillarId;
  number: string;
  title: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  paragraphs: string[];
  keyPoints?: {
    term: string;
    detail: string;
  }[];
  comparison?: {
    heading: string;
    columns: [string, string, string];
    rows: [string, string, string][];
  };
  principle?: {
    label: string;
    statement: string;
    attribution?: string;
  };
}

export interface ThinkerRef {
  name: string;
  years: string;
  contribution: string;
}

export interface ChapterWorkedExample {
  title: string;
  setup: string;
  steps: string[];
  result: string;
}

export interface ChapterGuide {
  /** Plain-language zero-prerequisite entry point for someone starting from scratch. */
  fromScratch: string[];
  /** Concrete everyday mental model or analogy bridging intuition to the formal concept. */
  analogy: string;
  /** Step-by-step worked example demonstrating the idea, method, or proof in action. */
  workedExample: ChapterWorkedExample;
  /** Full-depth nuance: formal derivation sketches, edge cases, limitations, or open debates. */
  deepDive: string[];
  /** Common misconception or trap beginners and practitioners alike hit. */
  commonPitfall: string;
  /** Unresolved question, boundary, or cross-disciplinary link worth exploring. */
  frontier?: string;
}

export interface Chapter {
  id: string;
  number: string;
  slug: string;
  part: string;
  domain: string;
  title: string;
  subtitle: string;
  summary: string;
  readTime: string;
  relatedModel?: string;
  sections: ChapterSection[];
  guide?: ChapterGuide;
  thinkers: ThinkerRef[];
  coreTerms: string[];
  takeaways: string[];
}

export interface CatalogEntry {
  id: string;
  name: string;
  group: string;
  summary: string;
  fields: {
    label: string;
    value: string;
  }[];
  relatedChapter: string;
}

export interface ReferenceCatalog {
  id: string;
  label: string;
  layout: 'accordion' | 'grid';
  groups?: string[];
  entries: CatalogEntry[];
}

export interface RegisteredModel {
  id: string;
  label: string;
  chapterRef: string;
  render: () => ReactNode;
}

export interface HistoricalEvent {
  year: string;
  title: string;
  school: string;
  figure: string;
  significance: string;
  paradigmShift: string;
}

export interface SchoolOfThought {
  id: string;
  name: string;
  era: string;
  corePremise: string;
  method: string;
  keyFigures: string;
  legacy: string;
}

export interface GlossaryEntry {
  term: string;
  domain: string;
  chapterNumber: string;
  definition: string;
}

export interface QuizQuestion {
  id: string;
  chapterNumber: string;
  domain: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DisciplineModuleContent {
  disciplineId: string;
  chapters: Chapter[];
  parts: string[];
  models: RegisteredModel[];
  catalogs: ReferenceCatalog[];
  timeline: HistoricalEvent[];
  schools: SchoolOfThought[];
  glossary: GlossaryEntry[];
  quiz: QuizQuestion[];
  catalogDisclaimer?: string;
}

/**
 * Lightweight manifest kept in the initial bundle so search, navigation,
 * and counts stay fast across all 4 pillars without eagerly loading full prose.
 */
export interface ModuleManifest {
  disciplineId: string;
  chapterCount: number;
  modelCount: number;
  catalogEntryCount: number;
  timelineCount: number;
  schoolCount: number;
  glossaryCount: number;
  quizCount: number;
  chapters: {
    id: string;
    number: string;
    title: string;
    domain: string;
  }[];
  models: {
    id: string;
    label: string;
    chapterRef: string;
  }[];
  load: () => Promise<DisciplineModuleContent>;
}

/* Legacy aliases retained for existing Psychology data files */
export type ChapterPart =
  | 'Foundations & Biology'
  | 'Mind & Cognition'
  | 'Self & Society'
  | 'Applied & Specialized';

export interface BiasEntry {
  id: string;
  name: string;
  category: 'Judgment' | 'Memory' | 'Social' | 'Defense Mechanism' | 'Reasoning' | 'Perceptual';
  summary: string;
  mechanism: string;
  example: string;
  countermeasure: string;
  relatedChapter: string;
}

export interface ClinicalCondition {
  id: string;
  name: string;
  spectrum: 'Internalizing' | 'Externalizing' | 'Thought Disorder' | 'Neurodevelopmental' | 'Trauma & Dissociation' | 'Somatic & Eating' | 'Neurocognitive';
  coreFeatures: string;
  neurobiology: string;
  maintenanceLoop: string;
  treatments: string;
  relatedChapter: string;
}

export interface DrugClassEntry {
  id: string;
  name: string;
  category: string;
  mechanism: string;
  primaryUses: string;
  tradeoffs: string;
  relatedChapter: string;
}

export type ModelId = string;
export type PsychSection = ModuleSection;
