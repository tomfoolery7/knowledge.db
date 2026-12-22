import katex from 'katex';
import { Fragment, type ReactNode, useMemo } from 'react';
import { parseMathSegments } from '../lib/math';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderLatex(expr: string, displayMode: boolean): string {
  return katex.renderToString(expr, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

/**
 * Safely renders **bold** and *italic* markers inside plain-text segments
 * using native React elements (never raw HTML injection). Leaves standalone
 * asterisks and spaced multiplication signs untouched.
 */
function renderInlineFormatting(text: string, keyPrefix: string): ReactNode {
  if (!text.includes('*')) return text;

  const pattern = /\*\*([^\s*](?:[^*]*?[^\s*])?)\*\*|\*([^\s*](?:[^*]*?[^\s*])?)\*/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[1] !== undefined) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${partIdx++}`} className="font-semibold text-[#EFEFEF]">
          {match[1]}
        </strong>
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <em key={`${keyPrefix}-i-${partIdx++}`} className="italic text-[#DEDEDE]">
          {match[2]}
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (nodes.length === 0) return text;
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return <Fragment>{nodes}</Fragment>;
}

/**
 * Renders plain prose with embedded KaTeX math ($...$ inline, $$...$$ display)
 * plus safe **bold** / *italic* emphasis. Plain text segments remain standard
 * React text nodes; only KaTeX output (generated with trust: false) is injected
 * into math spans.
 */
export function MathText({ text, className }: MathTextProps) {
  const segments = useMemo(() => parseMathSegments(text), [text]);

  if (segments.length === 1 && segments[0].type === 'text') {
    const formatted = renderInlineFormatting(segments[0].value, 't0');
    return className ? <span className={className}>{formatted}</span> : <>{formatted}</>;
  }

  const content = segments.map((seg, idx) => {
    if (seg.type === 'text') {
      return <Fragment key={idx}>{renderInlineFormatting(seg.value, `t${idx}`)}</Fragment>;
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
    <div className={`border border-[#1E1E1E] bg-[#0B0B0B] px-5 py-4 overflow-x-auto ${className}`}>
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
