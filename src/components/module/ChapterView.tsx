import { ArrowLeft, ArrowRight, Bookmark, Check, ChevronDown } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Chapter, GlossaryEntry, RegisteredModel } from '../../data/types';
import { MathText } from '../MathText';

type ReadingDepth = 'complete' | 'scratch' | 'rigor';

interface ChapterViewProps {
  chapters: Chapter[];
  models: RegisteredModel[];
  glossary?: GlossaryEntry[];
  chapter: Chapter;
  isRead: boolean;
  isBookmarked: boolean;
  onToggleRead: () => void;
  onToggleBookmark: () => void;
  onOpenChapter: (chapterId: string) => void;
  onBackToAtlas: () => void;
  onOpenModel: (modelId: string) => void;
}

export function ChapterView({
  chapters,
  models,
  glossary = [],
  chapter,
  isRead,
  isBookmarked,
  onToggleRead,
  onToggleBookmark,
  onOpenChapter,
  onBackToAtlas,
  onOpenModel,
}: ChapterViewProps) {
  const [depth, setDepth] = useState<ReadingDepth>('complete');
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  useEffect(() => {
    setExpandedTerm(null);
  }, [chapter.id]);

  const index = chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = index > 0 ? chapters[index - 1] : null;
  const nextChapter = index < chapters.length - 1 ? chapters[index + 1] : null;
  const relatedModel = chapter.relatedModel
    ? models.find((m) => m.id === chapter.relatedModel)
    : undefined;

  const chapterGlossary = useMemo(() => {
    const coreSet = new Set(chapter.coreTerms.map((t) => t.toLowerCase()));
    const seen = new Set<string>();
    const matched: GlossaryEntry[] = [];
    for (const entry of glossary) {
      const key = entry.term.toLowerCase();
      if (seen.has(key)) continue;
      if (entry.chapterNumber === chapter.number || coreSet.has(key)) {
        seen.add(key);
        matched.push(entry);
      }
    }
    return matched;
  }, [glossary, chapter.coreTerms, chapter.number]);

  const guide = chapter.guide;
  const showScratch = Boolean(guide && (depth === 'complete' || depth === 'scratch'));
  const showCore = !guide || depth === 'complete' || depth === 'rigor';
  const showWorked = Boolean(guide);
  const showDeep = Boolean(guide && (depth === 'complete' || depth === 'rigor'));

  const navLinks = useMemo(() => {
    const links: { id: string; label: string }[] = [];
    if (showScratch) links.push({ id: 'guide-from-scratch', label: 'Start From Scratch' });
    if (showCore) {
      for (const s of chapter.sections) {
        links.push({ id: s.id, label: s.title });
      }
    } else {
      links.push({ id: 'core-reference', label: 'Key Concepts' });
    }
    if (showWorked) links.push({ id: 'guide-worked-example', label: 'Worked Example' });
    if (showDeep) links.push({ id: 'guide-deep-dive', label: 'Going Deeper' });
    if (chapter.takeaways.length > 0) links.push({ id: 'chapter-takeaways', label: 'Takeaways' });
    return links;
  }, [chapter.sections, chapter.takeaways.length, showCore, showDeep, showScratch, showWorked]);

  return (
    <article className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
      <button
        type="button"
        onClick={onBackToAtlas}
        className="inline-flex items-center gap-2 text-xs text-[#858585] hover:text-[#EFEFEF] transition-colors mb-10 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Chapters</span>
      </button>

      {/* Chapter Header */}
      <header className="pb-10 border-b border-[#1E1E1E] max-w-3xl space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-sans tabular-nums text-[#858585]">
          <span>Chapter {chapter.number}</span>
          <span aria-hidden="true">·</span>
          <span>{chapter.domain}</span>
          <span aria-hidden="true">·</span>
          <span>{chapter.readTime}</span>
        </div>

        <h1
          className="font-sans tracking-tight text-[#EFEFEF] font-medium leading-[1.08]"
          style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)' }}
        >
          {chapter.title}
        </h1>

        <p className="text-lg text-[#B0B0B0] leading-relaxed">
          <MathText text={chapter.subtitle} />
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleRead}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isRead
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]'
                  : 'bg-transparent text-[#EFEFEF] border-[#333333] hover:border-[#EFEFEF]'
              }`}
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isRead ? 'Completed' : 'Mark as read'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isBookmarked
                  ? 'bg-[#181818] text-[#EFEFEF] border-[#EFEFEF]'
                  : 'bg-transparent text-[#B5B5B5] border-[#2A2A2A] hover:text-[#EFEFEF] hover:border-[#444444]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          {guide && (
            <div
              className="inline-flex items-center border border-[#242424] bg-[#0B0B0B] p-0.5 text-xs"
              role="group"
              aria-label="Reading depth"
            >
              {(
                [
                  { id: 'complete', label: 'Complete' },
                  { id: 'scratch', label: 'From Scratch' },
                  { id: 'rigor', label: 'Full Rigor' },
                ] as { id: ReadingDepth; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDepth(opt.id)}
                  className={`px-3 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    depth === opt.id
                      ? 'bg-[#EFEFEF] text-[#080808]'
                      : 'text-[#858585] hover:text-[#EFEFEF]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Reading Body + Margin Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pt-12">
        <div className="lg:col-span-8 space-y-14">
          {/* From Scratch Zero-Prerequisite Ramp */}
          {showScratch && guide && (
            <section
              id="guide-from-scratch"
              className="border border-[#222222] bg-[#0B0B0B] p-6 sm:p-8 space-y-6 scroll-mt-24 max-w-[70ch]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#1D1D1D] pb-4">
                <h2 className="font-sans tracking-tight text-xl sm:text-2xl text-[#EFEFEF] font-medium">
                  Start From Scratch
                </h2>
                <span className="text-[11px] font-sans tabular-nums text-[#858585]">
                  No prerequisites
                </span>
              </div>

              <div className="space-y-4">
                {guide.fromScratch.map((para, idx) => (
                  <p key={idx} className="text-[15.5px] text-[#CECECE] leading-[1.78]">
                    <MathText text={para} />
                  </p>
                ))}
              </div>

              <div className="pt-5 border-t border-[#1D1D1D] space-y-2">
                <p className="text-[11px] font-sans tabular-nums text-[#858585]">
                  Mental Model
                </p>
                <p className="text-sm sm:text-[15px] text-[#EFEFEF] leading-relaxed italic">
                  <MathText text={guide.analogy} />
                </p>
              </div>
            </section>
          )}

          {/* Core Sections */}
          {showCore ? (
            chapter.sections.map((section, sIdx) => (
              <section key={section.id} id={section.id} className="space-y-6 scroll-mt-24">
                <h2 className="font-sans tracking-tight text-2xl sm:text-3xl text-[#EFEFEF] font-medium">
                  <MathText text={section.title} />
                </h2>

                <div className="space-y-5 max-w-[68ch]">
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`text-[16px] text-[#C8C8C8] leading-[1.78] ${
                        !showScratch && sIdx === 0 && pIdx === 0
                          ? 'first-letter:font-sans first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.88] first-letter:text-[#EFEFEF]'
                          : ''
                      }`}
                    >
                      <MathText text={para} />
                    </p>
                  ))}
                </div>

                {section.principle && (
                  <blockquote className="my-8 py-7 border-y border-[#242424] max-w-[66ch]">
                    <p className="text-xs font-sans tabular-nums text-[#858585] mb-3">{section.principle.label}</p>
                    <p className="font-sans tracking-tight italic text-xl sm:text-2xl text-[#EFEFEF] leading-relaxed">
                      <MathText text={section.principle.statement} />
                    </p>
                  </blockquote>
                )}

                {section.keyPoints && (
                  <dl className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E] max-w-[68ch]">
                    {section.keyPoints.map((kp) => (
                      <div key={kp.term} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                        <dt className="sm:col-span-4 text-sm font-medium text-[#EFEFEF]">
                          <MathText text={kp.term} />
                        </dt>
                        <dd className="sm:col-span-8 text-sm text-[#A8A8A8] leading-relaxed">
                          <MathText text={kp.detail} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {section.comparison && (
                  <div className="pt-2 overflow-x-auto">
                    <p className="text-xs font-sans tabular-nums text-[#858585] mb-3">{section.comparison.heading}</p>
                    <table className="w-full text-left border-collapse min-w-[540px]">
                      <thead>
                        <tr className="border-y border-[#2B2B2B]">
                          {section.comparison.columns.map((col) => (
                            <th key={col} className="py-3 pr-5 text-xs font-sans font-normal text-[#858585]">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1A1A1A]">
                        {section.comparison.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            <td className="py-3.5 pr-5 text-sm font-medium text-[#EFEFEF] align-top">
                              <MathText text={row[0]} />
                            </td>
                            <td className="py-3.5 pr-5 text-sm text-[#B5B5B5] align-top leading-relaxed">
                              <MathText text={row[1]} />
                            </td>
                            <td className="py-3.5 text-sm text-[#9A9A9A] align-top leading-relaxed">
                              <MathText text={row[2]} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))
          ) : (
            <section id="core-reference" className="space-y-6 scroll-mt-24 max-w-[68ch]">
              <h2 className="font-sans tracking-tight text-2xl text-[#EFEFEF] font-medium">
                Key Concepts at a Glance
              </h2>
              <dl className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
                {chapter.sections.flatMap((s) => s.keyPoints ?? []).map((kp, i) => (
                  <div key={`${kp.term}-${i}`} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <dt className="sm:col-span-4 text-sm font-medium text-[#EFEFEF]">
                      <MathText text={kp.term} />
                    </dt>
                    <dd className="sm:col-span-8 text-sm text-[#A8A8A8] leading-relaxed">
                      <MathText text={kp.detail} />
                    </dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                onClick={() => setDepth('complete')}
                className="text-xs text-[#9A9A9A] hover:text-[#EFEFEF] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Show full chapter &amp; advanced derivation →
              </button>
            </section>
          )}

          {/* Worked Example */}
          {showWorked && guide && (
            <section
              id="guide-worked-example"
              className="border-y border-[#2A2A2A] bg-[#0B0B0B] px-6 sm:px-8 py-7 space-y-6 scroll-mt-24 max-w-[70ch]"
            >
              <div className="space-y-1.5">
                <p className="text-[11px] font-sans tabular-nums text-[#858585]">
                  Worked Example
                </p>
                <h2 className="font-sans tracking-tight text-xl sm:text-2xl text-[#EFEFEF] font-medium">
                  <MathText text={guide.workedExample.title} />
                </h2>
              </div>

              <p className="text-[15px] text-[#C8C8C8] leading-relaxed">
                <MathText text={guide.workedExample.setup} />
              </p>

              <ol className="space-y-4 divide-y divide-[#1A1A1A]">
                {guide.workedExample.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className={`flex gap-4 text-sm sm:text-[15px] text-[#C4C4C4] leading-[1.7] ${
                      idx > 0 ? 'pt-4' : ''
                    }`}
                  >
                    <span className="font-sans tabular-nums text-xs text-[#858585] pt-1 shrink-0 w-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 min-w-0">
                      <MathText text={step} />
                    </span>
                  </li>
                ))}
              </ol>

              <div className="pt-4 border-t border-[#222222] space-y-1.5">
                <p className="text-[11px] font-sans tabular-nums text-[#858585]">Result</p>
                <p className="text-sm sm:text-[15px] text-[#EFEFEF] leading-relaxed font-medium">
                  <MathText text={guide.workedExample.result} />
                </p>
              </div>
            </section>
          )}

          {/* Going Deeper + Common Pitfall + Frontier */}
          {showDeep && guide && (
            <section id="guide-deep-dive" className="space-y-8 scroll-mt-24 max-w-[68ch]">
              <div className="space-y-2 border-b border-[#1E1E1E] pb-4">
                <p className="text-[11px] font-sans tabular-nums text-[#858585]">
                  Full Rigor &amp; Nuance
                </p>
                <h2 className="font-sans tracking-tight text-2xl sm:text-3xl text-[#EFEFEF] font-medium">
                  Going Deeper
                </h2>
              </div>

              <div className="space-y-5">
                {guide.deepDive.map((para, idx) => (
                  <p key={idx} className="text-[16px] text-[#C8C8C8] leading-[1.78]">
                    <MathText text={para} />
                  </p>
                ))}
              </div>

              <div className="border-l-2 border-[#4A4A4A] pl-5 py-1 space-y-2">
                <p className="text-[11px] font-sans tabular-nums text-[#858585]">
                  Common Pitfall
                </p>
                <p className="text-sm sm:text-[15px] text-[#D0D0D0] leading-relaxed">
                  <MathText text={guide.commonPitfall} />
                </p>
              </div>

              {guide.frontier && (
                <div className="border-l-2 border-[#2A2A2A] pl-5 py-1 space-y-2">
                  <p className="text-[11px] font-sans tabular-nums text-[#858585]">
                    Open Frontier &amp; Bridges
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#B8B8B8] leading-relaxed">
                    <MathText text={guide.frontier} />
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Interactive Model Cross-Link */}
          {relatedModel && (
            <div className="border border-[#242424] bg-[#0D0D0D] px-6 py-5 flex items-center justify-between gap-6">
              <div className="space-y-1">
                <p className="text-xs font-sans tabular-nums text-[#858585]">Model · {relatedModel.chapterRef}</p>
                <h3 className="font-sans tracking-tight text-lg text-[#EFEFEF] font-medium">
                  {relatedModel.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenModel(relatedModel.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#EFEFEF] text-[#080808] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Core Takeaways */}
          {chapter.takeaways.length > 0 && (
            <section id="chapter-takeaways" className="pt-8 border-t border-[#1E1E1E] space-y-5 max-w-[68ch] scroll-mt-24">
              <h2 className="font-sans tracking-tight text-2xl text-[#EFEFEF] font-medium">Takeaways</h2>
              <ol className="space-y-4">
                {chapter.takeaways.map((point, idx) => (
                  <li key={idx} className="flex gap-4 text-sm text-[#B5B5B5] leading-relaxed">
                    <span className="font-sans tabular-nums text-xs text-[#7A7A7A] pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span><MathText text={point} /></span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Sequential Chapter Navigation */}
          <nav
            className="pt-10 border-t border-[#1E1E1E] grid grid-cols-1 sm:grid-cols-2 gap-6"
            aria-label="Chapter sequence"
          >
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onOpenChapter(prevChapter.id)}
                className="text-left group cursor-pointer space-y-1.5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-sans tabular-nums text-[#858585] group-hover:text-[#EFEFEF] transition-colors">
                  <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                  {prevChapter.number}
                </span>
                <div className="font-sans tracking-tight text-lg text-[#EFEFEF] group-hover:text-white transition-colors">
                  {prevChapter.title}
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => onOpenChapter(nextChapter.id)}
                className="text-left sm:text-right group cursor-pointer space-y-1.5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-sans tabular-nums text-[#858585] group-hover:text-[#EFEFEF] transition-colors">
                  {nextChapter.number}
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
                <div className="font-sans tracking-tight text-lg text-[#EFEFEF] group-hover:text-white transition-colors">
                  {nextChapter.title}
                </div>
              </button>
            )}
          </nav>
        </div>

        {/* Sticky Margin Rail */}
        <aside className="lg:col-span-4 lg:pl-8 lg:border-l border-[#1A1A1A] space-y-10 lg:sticky lg:top-24 lg:self-start">
          <div>
            <p className="text-xs font-sans tabular-nums text-[#858585] mb-3">Sections</p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[#9A9A9A] hover:text-[#EFEFEF] transition-colors leading-snug block"
                  >
                    <MathText text={link.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {chapterGlossary.length > 0 && (
            <div className="pt-8 border-t border-[#1A1A1A]">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-sans tabular-nums text-[#858585]">
                  Chapter Glossary ({chapterGlossary.length})
                </p>
                <span className="text-[11px] text-[#7A7A7A]">Offline</span>
              </div>
              <div className="divide-y divide-[#1A1A1A] border-y border-[#1A1A1A]">
                {chapterGlossary.map((entry) => {
                  const open = expandedTerm === entry.term;
                  return (
                    <div key={entry.term}>
                      <button
                        type="button"
                        onClick={() => setExpandedTerm(open ? null : entry.term)}
                        className="w-full py-2.5 flex items-center justify-between gap-2 text-left text-xs text-[#D5D5D5] hover:text-[#EFEFEF] transition-colors cursor-pointer"
                        aria-expanded={open}
                      >
                        <span className="font-medium leading-snug">{entry.term}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-[#7A7A7A] shrink-0 transition-transform ${
                            open ? 'rotate-180 text-[#EFEFEF]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {open && (
                        <p className="pb-3 pr-2 text-xs text-[#A5A5A5] leading-relaxed">
                          <MathText text={entry.definition} />
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {chapter.thinkers.length > 0 && (
            <div className="pt-8 border-t border-[#1A1A1A]">
              <p className="text-xs font-sans tabular-nums text-[#858585] mb-3">Key Figures</p>
              <div className="space-y-4">
                {chapter.thinkers.map((t) => (
                  <div key={t.name} className="space-y-1">
                    <div className="text-sm text-[#EFEFEF] font-medium">
                      {t.name}{' '}
                      <span className="font-sans tabular-nums text-xs font-normal text-[#7A7A7A]">
                        ({t.years})
                      </span>
                    </div>
                    <p className="text-xs text-[#9A9A9A] leading-relaxed">
                      <MathText text={t.contribution} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {chapter.coreTerms.length > 0 && chapterGlossary.length === 0 && (
            <div className="pt-8 border-t border-[#1A1A1A]">
              <p className="text-xs font-sans tabular-nums text-[#858585] mb-3">Terms</p>
              <p className="text-xs text-[#A5A5A5] leading-relaxed">
                {chapter.coreTerms.join(' · ')}
              </p>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
