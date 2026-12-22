import katex from 'katex';
import { Fragment, useMemo } from 'react';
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
 * Renders plain prose with embedded KaTeX math ($...$ inline, $$...$$ display).
 * Plain text segments remain standard React text nodes; only KaTeX output
 * (generated with trust: false) is injected into math spans.
 */
export function MathText({ text, className }: MathTextProps) {
  const segments = useMemo(() => parseMathSegments(text), [text]);

  if (segments.length === 1 && segments[0].type === 'text') {
    return className ? <span className={className}>{segments[0].value}</span> : <>{segments[0].value}</>;
  }

  const content = segments.map((seg, idx) => {
    if (seg.type === 'text') {
      return <Fragment key={idx}>{seg.value}</Fragment>;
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
