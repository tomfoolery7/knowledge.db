export type MathSegment =
  | { type: 'text'; value: string }
  | { type: 'inline'; value: string }
  | { type: 'display'; value: string };

/**
 * Shared tokenizer for LaTeX math embedded in prose.
 * Supports:
 *   - Display math: $$...$$
 *   - Inline math:  $...$
 *   - Escaped dollar: \$ -> literal $
 * Rejects common currency patterns (e.g. "$5 and $10", whitespace right after opening $
 * or right before closing $, and closing $ immediately followed by a digit).
 */
export function parseMathSegments(input: string): MathSegment[] {
  if (!input || (!input.includes('$') && !input.includes('\\$'))) {
    return [{ type: 'text', value: input }];
  }

  const segments: MathSegment[] = [];
  let textBuf = '';
  let i = 0;
  const len = input.length;

  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < len) {
    // Escaped dollar sign \$ -> literal $
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      let close = -1;
      for (let j = i + 2; j < len - 1; j++) {
        if (input[j] === '\\') {
          j++;
          continue;
        }
        if (input[j] === '$' && input[j + 1] === '$') {
          close = j;
          break;
        }
      }
      if (close !== -1) {
        const expr = input.slice(i + 2, close).trim();
        if (expr.length > 0) {
          flushText();
          segments.push({ type: 'display', value: expr });
          i = close + 2;
          continue;
        }
      }
      textBuf += '$$';
      i += 2;
      continue;
    }

    // Inline math $...$
    if (input[i] === '$') {
      const next = input[i + 1];
      if (next !== undefined && !/\s/.test(next) && next !== '$') {
        let close = -1;
        for (let j = i + 1; j < len; j++) {
          const ch = input[j];
          if (ch === '\\') {
            j++;
            continue;
          }
          if (ch === '\n') {
            break;
          }
          if (ch === '$') {
            const prev = input[j - 1];
            const after = input[j + 1];
            const validClose =
              prev !== undefined &&
              !/\s/.test(prev) &&
              (after === undefined || !/\d/.test(after));
            if (validClose && j > i + 1) {
              close = j;
              break;
            }
            break;
          }
        }
        if (close !== -1) {
          const expr = input.slice(i + 1, close);
          flushText();
          segments.push({ type: 'inline', value: expr });
          i = close + 1;
          continue;
        }
      }
      textBuf += '$';
      i += 1;
      continue;
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

/**
 * Checks whether a string contains suspicious unclosed $$ delimiters
 * (ignores escaped \$).
 */
export function hasUnclosedDisplayMath(input: string): boolean {
  let count = 0;
  for (let i = 0; i < input.length - 1; i++) {
    if (input[i] === '\\' && (input[i + 1] === '$' || input[i + 1] === '\\')) {
      i++;
      continue;
    }
    if (input[i] === '$' && input[i + 1] === '$') {
      count++;
      i++;
    }
  }
  return count % 2 !== 0;
}
