import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react';
import type { Chapter, RegisteredModel } from '../../data/types';
import { MathText } from '../MathText';

interface ChapterViewProps {
  chapters: Chapter[];
  models: RegisteredModel[];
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
  chapter,
  isRead,
  isBookmarked,
  onToggleRead,
  onToggleBookmark,
  onOpenChapter,
  onBackToAtlas,
  onOpenModel,
}: ChapterViewProps) {
  const index = chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = index > 0 ? chapters[index - 1] : null;
  const nextChapter = index < chapters.length - 1 ? chapters[index + 1] : null;
  const relatedModel = chapter.relatedModel
    ? models.find((m) => m.id === chapter.relatedModel)
    : undefined;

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

        <div className="flex flex-wrap items-center gap-3 pt-2">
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
      </header>

      {/* Reading Body + Margin Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pt-12">
        <div className="lg:col-span-8 space-y-14">
          {chapter.sections.map((section, sIdx) => (
            <section key={section.id} id={section.id} className="space-y-6 scroll-mt-24">
              <h2 className="font-sans tracking-tight text-2xl sm:text-3xl text-[#EFEFEF] font-medium">
                <MathText text={section.title} />
              </h2>

              <div className="space-y-5 max-w-[68ch]">
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-[16px] text-[#C8C8C8] leading-[1.78] ${
                      sIdx === 0 && pIdx === 0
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
          ))}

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
            <section className="pt-8 border-t border-[#1E1E1E] space-y-5 max-w-[68ch]">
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
              {chapter.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[#9A9A9A] hover:text-[#EFEFEF] transition-colors leading-snug block"
                  >
                    <MathText text={section.title} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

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

          {chapter.coreTerms.length > 0 && (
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
