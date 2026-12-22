import katex from 'katex';
import { Fragment, type ReactNode, useMemo } from 'react';
import { parseMathSegments } from '../lib/math';
import { type GlossaryLinkState, useGlossaryContext } from './GlossaryContext';

interface MathTextProps {
  text: string;
  className?: string;
  /** Disable inline glossary term links inside headings, buttons, or glossary definitions themselves. */
  disableGlossaryLinks?: boolean;
}

function renderLatex(expr: string, displayMode: boolean): string {
  return katex.renderToString(expr, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

function linkGlossaryTerms(
  plain: string,
  glossary: GlossaryLinkState | null,
  seenInBlock: Set<string>,
  keyPrefix: string
): ReactNode {
  if (!glossary || !glossary.pattern) return plain;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  glossary.pattern.lastIndex = 0;

  while ((match = glossary.pattern.exec(plain)) !== null) {
    const matchedText = match[1];
    const lower = matchedText.toLowerCase();
    if (seenInBlock.has(lower)) {
      continue;
    }
    const entry = glossary.byTerm.get(lower);
    if (!entry) continue;

    seenInBlock.add(lower);
    if (match.index > lastIndex) {
      nodes.push(plain.slice(lastIndex, match.index));
    }
    const isActive = glossary.activeTerm?.toLowerCase() === lower;
    nodes.push(
      <button
        key={`${keyPrefix}-g-${idx++}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          glossary.onSelectTerm(isActive ? null : entry.term);
        }}
        className={`inline p-0 m-0 bg-transparent border-b border-dotted transition-colors cursor-pointer text-left align-baseline ${
          isActive
            ? 'border-[#EFEFEF] text-[#EFEFEF]'
            : 'border-[#555555] text-inherit hover:border-[#EFEFEF] hover:text-[#EFEFEF]'
        }`}
        aria-expanded={isActive}
        title="View definition"
      >
        {matchedText}
      </button>
    );
    lastIndex = glossary.pattern.lastIndex;
  }

  if (nodes.length === 0) return plain;
  if (lastIndex < plain.length) {
    nodes.push(plain.slice(lastIndex));
  }
  return <Fragment>{nodes}</Fragment>;
}

/**
 * Safely renders **bold**, *italic*, and `inline code` markers inside plain-text
 * segments using native React elements (never raw HTML injection), plus optional
 * inline glossary buttons on first occurrence per block.
 */
function renderInlineFormatting(
  text: string,
  keyPrefix: string,
  glossary: GlossaryLinkState | null,
  seenInBlock: Set<string>
): ReactNode {
  if (!text.includes('*') && !text.includes('`')) {
    return linkGlossaryTerms(text, glossary, seenInBlock, keyPrefix);
  }

  const pattern =
    /`([^`]+)`|\*\*([^\s*](?:[^*]*?[^\s*])?)\*\*|\*([^\s*](?:[^*]*?[^\s*])?)\*/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        linkGlossaryTerms(
          text.slice(lastIndex, match.index),
          glossary,
          seenInBlock,
          `${keyPrefix}-p${partIdx}`
        )
      );
    }
    if (match[1] !== undefined) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${partIdx++}`}
          className="font-mono text-[0.87em] bg-[#141414] border border-[#242424] rounded px-1.5 py-0.5 text-[#E8E8E8]"
        >
          {match[1]}
        </code>
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${partIdx++}`} className="font-semibold text-[#EFEFEF]">
          {renderInlineFormatting(match[2], `${keyPrefix}-bi${partIdx}`, glossary, seenInBlock)}
        </strong>
      );
    } else if (match[3] !== undefined) {
      nodes.push(
        <em key={`${keyPrefix}-i-${partIdx++}`} className="italic text-[#DEDEDE]">
          {renderInlineFormatting(match[3], `${keyPrefix}-ei${partIdx}`, glossary, seenInBlock)}
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (nodes.length === 0) {
    return linkGlossaryTerms(text, glossary, seenInBlock, keyPrefix);
  }
  if (lastIndex < text.length) {
    nodes.push(
      linkGlossaryTerms(
        text.slice(lastIndex),
        glossary,
        seenInBlock,
        `${keyPrefix}-tail`
      )
    );
  }
  return <Fragment>{nodes}</Fragment>;
}

/**
 * Renders plain prose with embedded KaTeX math ($...$ inline, $$...$$ display),
 * safe **bold** / *italic* / `code` spans, and optional inline glossary links.
 */
export function MathText({ text, className, disableGlossaryLinks = false }: MathTextProps) {
  const glossaryCtx = useGlossaryContext();
  const glossary = disableGlossaryLinks ? null : glossaryCtx;
  const segments = useMemo(() => parseMathSegments(text), [text]);
  const seenInBlock = new Set<string>();

  if (segments.length === 1 && segments[0].type === 'text') {
    const formatted = renderInlineFormatting(segments[0].value, 't0', glossary, seenInBlock);
    return className ? <span className={className}>{formatted}</span> : <>{formatted}</>;
  }

  const content = segments.map((seg, idx) => {
    if (seg.type === 'text') {
      return (
        <Fragment key={idx}>
          {renderInlineFormatting(seg.value, `t${idx}`, glossary, seenInBlock)}
        </Fragment>
      );
    }
    if (seg.type === 'display') {
      return (
        <span
          key={idx}
          className="katex-block-wrap"
          dangerouslySetInnerHTML={{ __html: renderLatex(seg.value, true) }}
        />
      );
    }
    return (
      <span
        key={idx}
        className="katex-inline-wrap"
        dangerouslySetInnerHTML={{ __html: renderLatex(seg.value, false) }}
      />
    );
  });

  return className ? <span className={className}>{content}</span> : <>{content}</>;
}

interface MathBlockProps {
  tex: string;
  label?: string;
  className?: string;
}

/**
 * Standalone monochrome display equation container for interactive models or callouts.
 */
export function MathBlock({ tex, label, className = '' }: MathBlockProps) {
  const html = useMemo(() => renderLatex(tex, true), [tex]);

  return (
    <div className={`border border-[#1E1E1E] rounded-lg bg-[#0B0B0B] px-5 py-4 overflow-x-auto ${className}`}>
      {label && (
        <div className="text-[11px] font-sans tabular-nums text-[#858585] mb-2">{label}</div>
      )}
      <div
        className="text-[#EFEFEF] katex-standalone"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
