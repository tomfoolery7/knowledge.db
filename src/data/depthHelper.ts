import type { Chapter, ChapterGuide } from './types';

/**
 * Map of chapterId -> sectionIndex -> additional paragraphs to append
 * so summary-tier chapters match the multi-paragraph depth of the archive.
 */
export type ChapterDepthMap = Record<string, Record<number, string[]>>;

/**
 * Map of chapterId -> structured ChapterGuide (from-scratch ramp, analogy,
 * worked example, deep-dive rigor, common pitfall, and frontier).
 */
export type ChapterGuideMap = Record<string, ChapterGuide>;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function estimateChapterReadTime(chapter: Chapter): string {
  let words = countWords(chapter.title) + countWords(chapter.subtitle);
  for (const sec of chapter.sections) {
    words += countWords(sec.title);
    for (const p of sec.paragraphs) words += countWords(p);
    if (sec.keyPoints) {
      for (const kp of sec.keyPoints) words += countWords(kp.term) + countWords(kp.detail);
    }
    if (sec.comparison) {
      for (const row of sec.comparison.rows) {
        for (const cell of row) words += countWords(cell);
      }
    }
    if (sec.principle) words += countWords(sec.principle.statement);
  }
  if (chapter.guide) {
    for (const p of chapter.guide.fromScratch) words += countWords(p);
    words += countWords(chapter.guide.analogy);
    words += countWords(chapter.guide.workedExample.title);
    words += countWords(chapter.guide.workedExample.setup);
    for (const s of chapter.guide.workedExample.steps) words += countWords(s);
    words += countWords(chapter.guide.workedExample.result);
    for (const p of chapter.guide.deepDive) words += countWords(p);
    words += countWords(chapter.guide.commonPitfall);
    if (chapter.guide.frontier) words += countWords(chapter.guide.frontier);
  }
  for (const t of chapter.takeaways) words += countWords(t);
  const mins = Math.max(4, Math.round(words / 210));
  return `${mins} min read`;
}

export function applyChapterDepth(chapters: Chapter[], depth: ChapterDepthMap): Chapter[] {
  return chapters.map((ch) => {
    const patch = depth[ch.id];
    if (!patch) return ch;
    return {
      ...ch,
      sections: ch.sections.map((sec, idx) => {
        const extra = patch[idx];
        if (!extra || extra.length === 0) return sec;
        return {
          ...sec,
          paragraphs: [...sec.paragraphs, ...extra],
        };
      }),
    };
  });
}

export function applyChapterGuides(chapters: Chapter[], guides: ChapterGuideMap): Chapter[] {
  return chapters.map((ch) => {
    const guide = guides[ch.id];
    if (!guide) return ch;
    const enriched: Chapter = { ...ch, guide };
    return {
      ...enriched,
      readTime: estimateChapterReadTime(enriched),
    };
  });
}

