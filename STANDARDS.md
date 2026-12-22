# knowledge.db — Standards

Keep every rule short enough to actually follow.

## 1. Architecture
- **One taxonomy source**: `src/data/knowledgeMap.ts` holds pillars, disciplines, sub-disciplines, and `upstreamIds` (`downstreamIds` is auto-derived).
- **Per-discipline folders**: Put raw data under `src/data/<id>/`, interactive SVG models under `src/components/models/<id>/`, and the module entry at `src/data/modules/<id>.tsx`.
- **Lazy modules**: Register each subject with a title-only `ModuleManifest` and dynamic `import()` in `src/data/modules/index.ts`.
- **Generic UI**: Never hardcode subject names or `if (id === ...)` logic in shared components.
- **Static & GitHub Pages safe**: Relative assets (`base: './'`), hash URLs (`#/`), no server-only APIs or secrets.

## 2. Design
- **Sans-serif monochrome only**: `DM Sans` everywhere (`tabular-nums` for numbers/codes), `#080808` canvas, `#EFEFEF` primary ink, `#7A7A7A` minimum for readable text, zero color accents.
- **No images**: Use typography, hairline grids, and interactive monochrome SVG.
- **Titles only in chrome**: Navigation, cards, and directories show titles, codes, and counts only. Explanations belong inside content views.

## 3. Content
- **Mechanism over trivia**: Explain how and why something works, not just lists of facts.
- **Honest accuracy**: Verify dates, equations, and units. Never invent quotes or stats. Note major limits or open debates.
- **Standardized LaTeX**: Use KaTeX via `<MathText>` / `<MathBlock>` (bundled offline, `trust: false`). Delimit inline math with `$...$` and display equations with `$$...$$`; escape literal currency as `\$`.
- **Core + native fit**: Every subject gets `chapters`, `glossary`, and `quiz`. Add `models`, `catalogs`, `timeline`, or `schools` only when they genuinely fit the field.
- **No filler**: Cut intro fluff. Every sentence should teach, compare, or clarify.

## 4. Done Check
1. `npm run lint` passes.
2. `npm run validate` passes (includes KaTeX syntax validation across all modules).
3. `npm run build` passes and outputs a separate JS chunk for each module.
