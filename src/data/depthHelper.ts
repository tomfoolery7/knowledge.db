import type { Chapter } from './types';

/**
 * Map of chapterId -> sectionIndex -> additional paragraphs to append
 * so summary-tier chapters match the multi-paragraph depth of the archive.
 */
export type ChapterDepthMap = Record<string, Record<number, string[]>>;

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
