import { DISCIPLINES, PILLARS } from '../data/knowledgeMap';
import { getAllManifests, loadModule } from '../data/modules';
import type { DisciplineModuleContent } from '../data/types';

export interface OfflineExportProgress {
  loaded: number;
  total: number;
}

interface SerializedModule {
  disciplineId: string;
  parts: string[];
  chapters: DisciplineModuleContent['chapters'];
  catalogs: DisciplineModuleContent['catalogs'];
  timeline: DisciplineModuleContent['timeline'];
  schools: DisciplineModuleContent['schools'];
  glossary: DisciplineModuleContent['glossary'];
  quiz: DisciplineModuleContent['quiz'];
  catalogDisclaimer?: string;
}

/**
 * Safely encodes JSON for embedding inside a <script type="application/json"> block
 * so no sequence (such as </script> or U+2028) can break out of the script element.
 */
function safeJsonEmbed(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function buildOfflineHtml(payload: {
  exportedAt: string;
  pillars: typeof PILLARS;
  disciplines: typeof DISCIPLINES;
  modules: SerializedModule[];
}): string {
  const jsonPayload = safeJsonEmbed(payload);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#080808" />
<title>knowledge.db — Offline Archive</title>
<style>
:root {
  color-scheme: dark;
  --bg: #080808;
  --panel: #0D0D0D;
  --card: #111111;
  --hover: #181818;
  --border: #232323;
  --border-soft: #1B1B1B;
  --ink: #EFEFEF;
  --muted: #8F8F8F;
  --soft: #C4C4C4;
  --dim: #6F6F6F;
  --r-sm: 6px;
  --r-md: 8px;
  --r-lg: 10px;
}
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Helvetica, Arial, sans-serif;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; }
button, input {
  font-family: inherit;
  color: inherit;
}
header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(8, 8, 8, 0.94);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border-soft);
}
.header-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.brand {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.02em;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
  white-space: nowrap;
}
.nav-group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 500;
  border-radius: var(--r-sm);
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--ink);
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;
  white-space: nowrap;
}
.btn:hover { background: var(--hover); border-color: #3A3A3A; }
.btn-primary {
  background: var(--ink);
  color: #080808;
  border-color: var(--ink);
}
.btn-primary:hover { background: #FFFFFF; }
.btn-ghost {
  background: transparent;
  border-color: transparent;
  color: var(--muted);
}
.btn-ghost:hover { color: var(--ink); background: var(--panel); }
.btn-active {
  background: var(--ink);
  color: #080808;
  border-color: var(--ink);
}
main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 28px 20px 72px;
}
.meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
h1 {
  font-size: clamp(24px, 4vw, 38px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.18;
  margin: 8px 0 0;
}
h2 {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.015em;
  margin: 0;
}
h3 {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
}
.divider {
  border: 0;
  border-top: 1px solid var(--border-soft);
  margin: 24px 0;
}
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 14px;
  margin-top: 22px;
}
.pillar-card {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.pillar-head {
  padding: 16px 18px;
  border-bottom: 1px solid var(--border-soft);
  background: var(--card);
}
.disc-list {
  display: flex;
  flex-direction: column;
}
.disc-row {
  border-bottom: 1px solid var(--border-soft);
}
.disc-row:last-child { border-bottom: 0; }
.disc-btn {
  width: 100%;
  text-align: left;
  padding: 12px 18px;
  background: transparent;
  border: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  transition: background 120ms ease;
}
.disc-btn:hover { background: var(--hover); }
.disc-code { font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; display: block; }
.disc-name { font-size: 14px; font-weight: 500; color: var(--ink); }
.disc-count { font-size: 11px; color: var(--dim); font-variant-numeric: tabular-nums; }
.input {
  width: 100%;
  max-width: 420px;
  padding: 9px 13px;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--r-sm);
  font-size: 13px;
  color: var(--ink);
  outline: none;
}
.input:focus { border-color: #555; }
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-soft);
  margin: 20px 0 24px;
}
.chapter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}
.card {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  padding: 16px 18px;
}
.card-click {
  text-align: left;
  cursor: pointer;
  width: 100%;
  transition: background 120ms ease, border-color 120ms ease;
}
.card-click:hover { background: var(--card); border-color: #3A3A3A; }
.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
}
@media (min-width: 960px) {
  .article-layout {
    grid-template-columns: minmax(0, 1fr) 260px;
    align-items: start;
  }
  .toc-rail {
    position: sticky;
    top: 76px;
  }
}
.prose { font-size: 15px; color: #D4D4D4; }
.prose p { margin: 0 0 14px; }
.prose code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.87em;
  background: #141414;
  border: 1px solid #262626;
  border-radius: 4px;
  padding: 1px 5px;
  color: #EBEBEB;
}
.math-inline {
  font-family: "STIX Two Math", "Cambria Math", Georgia, serif;
  color: #F2F2F2;
  padding: 0 1px;
}
.math-block {
  display: block;
  margin: 12px 0;
  padding: 12px 16px;
  background: #0B0B0B;
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  font-family: "STIX Two Math", "Cambria Math", Georgia, serif;
  font-size: 16px;
  overflow-x: auto;
  text-align: center;
  color: #EFEFEF;
}
.callout {
  background: #0C0C0C;
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  padding: 18px 20px;
  margin: 18px 0;
}
.callout-label {
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 8px;
}
.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  margin: 16px 0;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
th, td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid var(--border-soft);
  vertical-align: top;
}
th {
  background: var(--card);
  color: var(--muted);
  font-weight: 500;
  font-size: 12px;
}
tr:last-child td { border-bottom: 0; }
.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: var(--r-sm);
  border: 1px solid var(--border);
  background: var(--panel);
  font-size: 12px;
  color: var(--soft);
  cursor: pointer;
}
.chip:hover { border-color: #444; color: var(--ink); }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.step-item {
  border-left: 2px solid var(--border);
  padding: 6px 0 6px 14px;
  margin: 8px 0;
}
.quiz-opt {
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border-radius: var(--r-sm);
  border: 1px solid var(--border);
  background: var(--bg);
  cursor: pointer;
  margin-top: 6px;
  font-size: 13px;
  transition: border-color 120ms ease, background 120ms ease;
}
.quiz-opt:hover { border-color: #444; background: var(--panel); }
.quiz-opt.selected { border-color: var(--ink); background: var(--hover); }
.quiz-opt.correct { border-color: #EFEFEF; background: #1E1E1E; }
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 24px;
}
.modal {
  width: 100%;
  max-width: 680px;
  background: var(--panel);
  border: 1px solid #2D2D2D;
  border-radius: var(--r-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 80vh;
}
.modal-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-soft);
}
.modal-head input {
  flex: 1;
  background: transparent;
  border: 0;
  outline: none;
  font-size: 14px;
  color: var(--ink);
}
.modal-results {
  overflow-y: auto;
  divide: 1px solid var(--border-soft);
}
.search-row {
  width: 100%;
  text-align: left;
  padding: 11px 16px;
  border: 0;
  border-bottom: 1px solid var(--border-soft);
  background: transparent;
  cursor: pointer;
  display: block;
}
.search-row:hover { background: var(--hover); }
.toc-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 8px;
}
.toc-link {
  font-size: 12px;
  color: var(--muted);
  text-decoration: none;
  padding: 4px 8px;
  border-radius: 5px;
  cursor: pointer;
  border: 0;
  background: transparent;
  text-align: left;
}
.toc-link:hover { color: var(--ink); background: var(--panel); }
footer {
  max-width: 1280px;
  margin: 0 auto;
  padding: 18px 20px 36px;
  border-top: 1px solid var(--border-soft);
  font-size: 12px;
  color: var(--dim);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}
.hidden { display: none !important; }
</style>
</head>
<body>
<header>
  <div class="header-inner">
    <button class="brand" id="homeBtn" type="button">knowledge.db</button>
    <div class="nav-group">
      <button class="btn btn-ghost" id="indexBtn" type="button">Index</button>
      <button class="btn btn-primary" id="searchBtn" type="button">Search</button>
    </div>
  </div>
</header>
<main id="app"></main>
<footer>
  <span id="footerStats">Offline Archive</span>
  <span>Self-contained HTML · Works without internet</span>
</footer>
<div id="searchModal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-label="Search archive">
  <div class="modal" id="searchDialog">
    <div class="modal-head">
      <input id="searchInput" type="text" placeholder="Search all chapters, guides, glossary, history..." autocomplete="off" />
      <button class="btn" id="closeSearchBtn" type="button">Esc</button>
    </div>
    <div class="modal-results" id="searchResults"></div>
  </div>
</div>
<script id="archive-data" type="application/json">${jsonPayload}</script>
<script>
(function () {
  var DATA = JSON.parse(document.getElementById('archive-data').textContent);
  var MOD_BY_ID = {};
  var DISC_BY_ID = {};
  DATA.disciplines.forEach(function (d) { DISC_BY_ID[d.id] = d; });
  DATA.modules.forEach(function (m) { MOD_BY_ID[m.disciplineId] = m; });

  var READ_KEY = 'kdb_offline_read_v1';
  var BOOK_KEY = 'kdb_offline_book_v1';
  function loadSetMap(k) {
    try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveSetMap(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  var state = {
    view: 'home',
    disciplineId: DATA.disciplines[0].id,
    tab: 'chapters',
    chapterId: '',
    filter: '',
    fromScratch: false,
    showDeepDive: false,
    revealedSteps: 0,
    revealAllSteps: false,
    quizAnswers: {},
    readMap: loadSetMap(READ_KEY),
    bookMap: loadSetMap(BOOK_KEY),
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var BS = String.fromCharCode(92);
  var LATEX_MAP = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ',
    mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ',
    tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π',
    Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    implies: '⇒', Rightarrow: '⇒', iff: '⇔', to: '→', rightarrow: '→', leftarrow: '←',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠',
    approx: '≈', sim: '∼', equiv: '≡', propto: '∝', infty: '∞',
    partial: '∂', nabla: '∇', sum: '∑', prod: '∏', int: '∫',
    'in': '∈', notin: '∉', subset: '⊂', subseteq: '⊆', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', neg: '¬', land: '∧', lor: '∨',
    perp: '⊥', circ: '°', dots: '…', ldots: '…', cdots: '⋯',
    hbar: 'ħ', ell: 'ℓ', emptyset: '∅', varnothing: '∅', quad: '  '
  };
  var BB_MAP = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ' };

  function texToReadable(tex) {
    var s = String(tex || '').trim();
    s = s.replace(new RegExp(BS + BS + 'frac\\\\{([^{}]+)\\\\}\\\\{([^{}]+)\\\\}', 'g'), '($1)/($2)');
    s = s.replace(new RegExp(BS + BS + 'frac\\\\{([^{}]+)\\\\}\\\\{([^{}]+)\\\\}', 'g'), '($1)/($2)');
    s = s.replace(new RegExp(BS + BS + 'sqrt\\\\{([^{}]+)\\\\}', 'g'), '√($1)');
    s = s.replace(new RegExp(BS + BS + 'mathbb\\\\{([RNZQC])\\\\}', 'g'), function (_, ch) { return BB_MAP[ch] || ch; });
    s = s.replace(new RegExp(BS + BS + '(?:text|mathrm|mathbf|mathit|operatorname)\\\\{([^{}]+)\\\\}', 'g'), '$1');
    s = s.replace(new RegExp(BS + BS + '(?:bar|hat|tilde)\\\\{([^{}]+)\\\\}', 'g'), '$1');
    s = s.replace(new RegExp(BS + BS + 'vec\\\\{([^{}]+)\\\\}', 'g'), '$1→');
    s = s.replace(new RegExp(BS + BS + '(?:left|right)', 'g'), '');
    s = s.replace(new RegExp(BS + BS + '([a-zA-Z]+)', 'g'), function (_, cmd) {
      return Object.prototype.hasOwnProperty.call(LATEX_MAP, cmd) ? LATEX_MAP[cmd] : cmd;
    });
    s = s.replace(new RegExp(BS + BS + '([%$#&_{}])', 'g'), '$1');
    s = s.replace(new RegExp(BS + BS + '[,;:! ]', 'g'), ' ');
    s = s.replace(/\\{([^{}]{1,6})\\}/g, '$1');
    s = s.replace(/\\s+/g, ' ').trim();
    return esc(s);
  }

  function formatText(raw) {
    if (!raw) return '';
    var s = String(raw);
    var tokens = [];
    function stash(html) {
      tokens.push(html);
      return '\\u0000' + (tokens.length - 1) + '\\u0000';
    }
    s = s.replace(new RegExp(BS + BS + '[$]', 'g'), function () { return stash('$'); });
    s = s.replace(/\\$\\$([\\s\\S]+?)\\$\\$/g, function (_, expr) {
      return stash('<span class="math-block">' + texToReadable(expr) + '</span>');
    });
    s = s.replace(/\\$([^$\\n]+?)\\$/g, function (_, expr) {
      return stash('<span class="math-inline">' + texToReadable(expr) + '</span>');
    });
    s = s.replace(/\`([^\`]+)\`/g, function (_, code) {
      return stash('<code>' + esc(code) + '</code>');
    });
    s = esc(s);
    s = s.replace(/\\*\\*([^\\n*]+?)\\*\\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\\*([^\\s*](?:[^*]*?[^\\s*])?)\\*/g, '$1<em>$2</em>');
    s = s.replace(/\\u0000(\\d+)\\u0000/g, function (_, i) { return tokens[Number(i)]; });
    return s;
  }

  var SEARCH_INDEX = [];
  function buildSearchIndex() {
    DATA.disciplines.forEach(function (d) {
      SEARCH_INDEX.push({
        kind: 'Discipline', title: d.code + ' ' + d.name, meta: 'Index',
        text: (d.code + ' ' + d.name + ' ' + d.canonicalConcepts.join(' ')).toLowerCase(),
        go: function () { openDiscipline(d.id, 'chapters'); }
      });
      var mod = MOD_BY_ID[d.id];
      if (!mod) return;
      mod.chapters.forEach(function (ch) {
        var gTxt = ch.guide ? [
          ch.guide.fromScratch.join(' '), ch.guide.analogy, ch.guide.workedExample.title,
          ch.guide.workedExample.setup, ch.guide.workedExample.steps.join(' '),
          ch.guide.workedExample.result, ch.guide.deepDive.join(' '),
          ch.guide.commonPitfall, ch.guide.frontier || ''
        ].join(' ') : '';
        SEARCH_INDEX.push({
          kind: d.name + ' · Ch. ' + ch.number, title: ch.title, meta: ch.domain,
          text: (ch.title + ' ' + ch.domain + ' ' + ch.summary + ' ' + ch.coreTerms.join(' ') + ' ' + gTxt).toLowerCase(),
          go: function () { openChapter(d.id, ch.id); }
        });
      });
      mod.glossary.forEach(function (g) {
        SEARCH_INDEX.push({
          kind: d.name + ' · Glossary', title: g.term, meta: g.domain,
          text: (g.term + ' ' + g.definition + ' ' + g.domain).toLowerCase(),
          go: function () { openDiscipline(d.id, 'glossary'); }
        });
      });
      mod.catalogs.forEach(function (cat) {
        cat.entries.forEach(function (e) {
          SEARCH_INDEX.push({
            kind: d.name + ' · ' + cat.label, title: e.name, meta: e.group,
            text: (e.name + ' ' + e.group + ' ' + e.summary).toLowerCase(),
            go: function () { openDiscipline(d.id, 'index'); }
          });
        });
      });
      mod.timeline.forEach(function (h) {
        SEARCH_INDEX.push({
          kind: d.name + ' · History', title: h.year + ' — ' + h.title, meta: h.figure,
          text: (h.year + ' ' + h.title + ' ' + h.figure + ' ' + h.school + ' ' + h.significance).toLowerCase(),
          go: function () { openDiscipline(d.id, 'history'); }
        });
      });
      mod.quiz.forEach(function (q) {
        var ch = mod.chapters.find(function (c) { return c.number === q.chapterNumber; });
        SEARCH_INDEX.push({
          kind: d.name + ' · Quiz', title: q.prompt, meta: 'Ch. ' + q.chapterNumber,
          text: (q.prompt + ' ' + q.explanation + ' ' + q.options.join(' ')).toLowerCase(),
          go: function () { if (ch) openChapter(d.id, ch.id); else openDiscipline(d.id, 'quiz'); }
        });
      });
    });
  }
  buildSearchIndex();

  var totalCh = DATA.modules.reduce(function (a, m) { return a + m.chapters.length; }, 0);
  var totalGloss = DATA.modules.reduce(function (a, m) { return a + m.glossary.length; }, 0);
  var totalQuiz = DATA.modules.reduce(function (a, m) { return a + m.quiz.length; }, 0);
  document.getElementById('footerStats').textContent =
    DATA.disciplines.length + ' Disciplines · ' + totalCh + ' Chapters · ' + totalGloss + ' Glossary · ' + totalQuiz + ' Quiz · Exported ' + DATA.exportedAt;

  function openHome() {
    state.view = 'home';
    render();
    window.scrollTo(0, 0);
  }
  function openDiscipline(id, tab) {
    state.view = 'discipline';
    state.disciplineId = id;
    state.tab = tab || 'chapters';
    render();
    window.scrollTo(0, 0);
  }
  function openChapter(discId, chId) {
    state.view = 'chapter';
    state.disciplineId = discId;
    state.chapterId = chId;
    state.showDeepDive = false;
    state.revealedSteps = 0;
    state.revealAllSteps = false;
    render();
    window.scrollTo(0, 0);
  }
  function isRead(discId, chId) { return (state.readMap[discId] || []).indexOf(chId) !== -1; }
  function isBook(discId, chId) { return (state.bookMap[discId] || []).indexOf(chId) !== -1; }
  function toggleMap(map, key, discId, chId) {
    var list = (map[discId] || []).slice();
    var idx = list.indexOf(chId);
    if (idx === -1) list.push(chId); else list.splice(idx, 1);
    map[discId] = list;
    saveSetMap(key, map);
    render();
  }

  function renderHome() {
    var q = state.filter.trim().toLowerCase();
    var html = '<div class="meta-row"><span>' + DATA.pillars.length + ' Pillars</span><span>·</span><span>' +
      DATA.disciplines.length + ' Disciplines</span><span>·</span><span>' + totalCh + ' Chapters</span><span>·</span><span>Offline Snapshot</span></div>' +
      '<h1>Knowledge Index</h1>' +
      '<div style="margin-top:16px"><input class="input" id="filterInput" type="text" placeholder="Filter disciplines..." value="' + esc(state.filter) + '" /></div>' +
      '<div class="pillars-grid">';
    DATA.pillars.forEach(function (p) {
      var list = DATA.disciplines.filter(function (d) {
        if (d.pillarId !== p.id) return false;
        if (!q) return true;
        return d.name.toLowerCase().indexOf(q) !== -1 ||
          d.code.toLowerCase().indexOf(q) !== -1 ||
          d.subDisciplines.some(function (s) { return s.name.toLowerCase().indexOf(q) !== -1; });
      });
      html += '<section class="pillar-card"><div class="pillar-head"><div class="meta-row">' + esc(p.number) +
        '</div><h2 style="margin-top:4px;font-size:16px">' + esc(p.title) + '</h2></div><div class="disc-list">';
      if (list.length === 0) {
        html += '<div style="padding:14px 18px;font-size:12px;color:#6F6F6F">None</div>';
      } else {
        list.forEach(function (d) {
          var mod = MOD_BY_ID[d.id];
          var cnt = mod ? mod.chapters.length + ' ch' : 'Mapped';
          html += '<div class="disc-row"><button class="disc-btn" type="button" data-disc="' + esc(d.id) + '">' +
            '<span><span class="disc-code">' + esc(d.code) + '</span><span class="disc-name">' + esc(d.name) + '</span></span>' +
            '<span class="disc-count">' + cnt + '</span></button></div>';
        });
      }
      html += '</div></section>';
    });
    html += '</div>';
    return html;
  }

  function renderDiscipline() {
    var d = DISC_BY_ID[state.disciplineId];
    var mod = MOD_BY_ID[d.id];
    var tabs = [
      ['chapters', 'Chapters (' + mod.chapters.length + ')'],
      ['index', 'Reference (' + mod.catalogs.reduce(function (a, c) { return a + c.entries.length; }, 0) + ')'],
      ['history', 'History (' + mod.timeline.length + ')'],
      ['glossary', 'Glossary (' + mod.glossary.length + ')'],
      ['quiz', 'Quiz (' + mod.quiz.length + ')'],
    ];
    var html = '<button class="btn btn-ghost" type="button" id="backHome">← Index</button>' +
      '<div class="meta-row" style="margin-top:14px"><span>' + esc(d.code) + '</span><span>·</span><span>' +
      esc(DATA.pillars.find(function (p) { return p.id === d.pillarId; }).title) + '</span></div>' +
      '<h1>' + esc(d.name) + '</h1><div class="tabs">';
    tabs.forEach(function (t) {
      html += '<button class="btn ' + (state.tab === t[0] ? 'btn-active' : '') + '" type="button" data-tab="' + t[0] + '">' + esc(t[1]) + '</button>';
    });
    html += '</div>';

    if (state.tab === 'chapters') {
      html += '<div class="chapter-grid">';
      mod.chapters.forEach(function (ch) {
        var r = isRead(d.id, ch.id);
        var b = isBook(d.id, ch.id);
        html += '<button class="card card-click" type="button" data-ch="' + esc(ch.id) + '">' +
          '<div class="meta-row"><span>Ch. ' + esc(ch.number) + '</span><span>·</span><span>' + esc(ch.domain) + '</span>' +
          (r ? '<span>· Read</span>' : '') + (b ? '<span>· Saved</span>' : '') + '</div>' +
          '<h3 style="margin-top:8px;font-size:15px">' + esc(ch.title) + '</h3>' +
          '<p style="margin:6px 0 0;font-size:13px;color:#9A9A9A">' + esc(ch.subtitle) + '</p></button>';
      });
      html += '</div>';
    } else if (state.tab === 'index') {
      mod.catalogs.forEach(function (cat) {
        html += '<h2 style="margin:20px 0 12px">' + esc(cat.label) + '</h2><div class="chapter-grid">';
        cat.entries.forEach(function (e) {
          html += '<div class="card"><div class="meta-row">' + esc(e.group) + '</div><h3 style="margin-top:6px">' + esc(e.name) + '</h3>' +
            '<p style="margin:6px 0 0;font-size:13px;color:#B5B5B5">' + formatText(e.summary) + '</p></div>';
        });
        html += '</div>';
      });
    } else if (state.tab === 'history') {
      html += '<h2 style="margin-bottom:12px">Timeline</h2><div class="table-wrap"><table><thead><tr><th>Year</th><th>Event</th><th>Significance</th></tr></thead><tbody>';
      mod.timeline.forEach(function (h) {
        html += '<tr><td style="white-space:nowrap;font-variant-numeric:tabular-nums">' + esc(h.year) + '</td>' +
          '<td><strong>' + esc(h.title) + '</strong><div style="font-size:12px;color:#8F8F8F">' + esc(h.figure) + '</div></td>' +
          '<td>' + formatText(h.significance) + '</td></tr>';
      });
      html += '</tbody></table></div>';
      if (mod.schools.length) {
        html += '<h2 style="margin:28px 0 12px">Schools of Thought</h2><div class="chapter-grid">';
        mod.schools.forEach(function (s) {
          html += '<div class="card"><div class="meta-row">' + esc(s.era) + '</div><h3 style="margin-top:6px">' + esc(s.name) + '</h3>' +
            '<p style="margin:6px 0 0;font-size:13px;color:#B5B5B5">' + formatText(s.corePremise) + '</p></div>';
        });
        html += '</div>';
      }
    } else if (state.tab === 'glossary') {
      html += '<div class="chapter-grid">';
      mod.glossary.forEach(function (g) {
        html += '<div class="card"><div class="meta-row"><span>' + esc(g.domain) + '</span><span>· Ch. ' + esc(g.chapterNumber) + '</span></div>' +
          '<h3 style="margin-top:6px">' + esc(g.term) + '</h3>' +
          '<p style="margin:6px 0 0;font-size:13px;color:#C4C4C4">' + formatText(g.definition) + '</p></div>';
      });
      html += '</div>';
    } else if (state.tab === 'quiz') {
      html += renderQuizBlock(d.id, mod.quiz);
    }
    return html;
  }

  function renderQuizBlock(discId, questions) {
    if (!questions.length) return '';
    var html = '<div style="display:flex;flex-direction:column;gap:14px">';
    questions.forEach(function (q, qi) {
      var key = discId + ':' + q.id;
      var ans = state.quizAnswers[key];
      html += '<div class="card"><div class="meta-row">Ch. ' + esc(q.chapterNumber) + ' · ' + esc(q.domain) + '</div>' +
        '<p style="margin:8px 0 10px;font-size:14px;font-weight:500;color:#EFEFEF">' + formatText(q.prompt) + '</p>';
      q.options.forEach(function (opt, oi) {
        var cls = 'quiz-opt';
        if (ans === oi) cls += (oi === q.correctIndex ? ' correct' : ' selected');
        else if (ans != null && oi === q.correctIndex) cls += ' correct';
        html += '<button type="button" class="' + cls + '" data-qkey="' + esc(key) + '" data-qopt="' + oi + '">' +
          formatText(opt) + '</button>';
      });
      if (ans != null) {
        var ok = ans === q.correctIndex;
        html += '<div style="margin-top:10px;padding-top:10px;border-top:1px solid #1E1E1E;font-size:13px;color:#C4C4C4">' +
          '<strong>' + (ok ? 'Correct.' : 'Not quite.') + '</strong> ' + formatText(q.explanation) + '</div>';
      }
      html += '</div>';
    });
    html += '</div>';
    return html;
  }

  function renderChapter() {
    var d = DISC_BY_ID[state.disciplineId];
    var mod = MOD_BY_ID[d.id];
    var chIdx = mod.chapters.findIndex(function (c) { return c.id === state.chapterId; });
    if (chIdx === -1) chIdx = 0;
    var ch = mod.chapters[chIdx];
    var prev = chIdx > 0 ? mod.chapters[chIdx - 1] : null;
    var next = chIdx < mod.chapters.length - 1 ? mod.chapters[chIdx + 1] : null;
    var read = isRead(d.id, ch.id);
    var saved = isBook(d.id, ch.id);

    var html = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px">' +
      '<button class="btn btn-ghost" type="button" id="backDisc">← ' + esc(d.name) + '</button>' +
      '<div class="nav-group">' +
      '<button class="btn ' + (state.fromScratch ? 'btn-active' : '') + '" type="button" id="toggleScratch">' +
        (state.fromScratch ? 'From Scratch: On' : 'From Scratch') + '</button>' +
      '<button class="btn ' + (saved ? 'btn-active' : '') + '" type="button" id="toggleBook">' + (saved ? 'Saved' : 'Save') + '</button>' +
      '<button class="btn ' + (read ? 'btn-active' : '') + '" type="button" id="toggleRead">' + (read ? 'Read' : 'Mark Read') + '</button>' +
      '</div></div>';

    html += '<div class="meta-row"><span>' + esc(d.code) + '</span><span>·</span><span>Ch. ' + esc(ch.number) + '</span><span>·</span><span>' +
      esc(ch.domain) + '</span><span>·</span><span>' + esc(ch.readTime) + '</span></div>' +
      '<h1>' + esc(ch.title) + '</h1>' +
      '<p style="font-size:16px;color:#A8A8A8;margin:8px 0 0;max-width:780px">' + esc(ch.subtitle) + '</p>' +
      '<hr class="divider" />';

    html += '<div class="article-layout"><div class="prose">';
    html += '<p style="font-size:16px;color:#E5E5E5">' + formatText(ch.summary) + '</p>';

    if (d.upstreamIds.length || d.downstreamIds.length) {
      html += '<div class="callout" style="padding:14px 18px"><div class="callout-label">Cross-Discipline Bridges</div>';
      if (d.upstreamIds.length) {
        html += '<div style="font-size:12px;color:#8F8F8F">Builds on</div><div class="chips">';
        d.upstreamIds.forEach(function (uid) {
          var u = DISC_BY_ID[uid]; if (!u) return;
          html += '<button class="chip" type="button" data-disc="' + esc(uid) + '">' + esc(u.code + ' ' + u.name) + '</button>';
        });
        html += '</div>';
      }
      if (d.downstreamIds.length) {
        html += '<div style="font-size:12px;color:#8F8F8F;margin-top:10px">Feeds next</div><div class="chips">';
        d.downstreamIds.forEach(function (did) {
          var dw = DISC_BY_ID[did]; if (!dw) return;
          html += '<button class="chip" type="button" data-disc="' + esc(did) + '">' + esc(dw.code + ' ' + dw.name) + '</button>';
        });
        html += '</div>';
      }
      html += '</div>';
    }

    if (state.fromScratch && ch.coreTerms && ch.coreTerms.length) {
      var matching = mod.glossary.filter(function (g) {
        return ch.coreTerms.some(function (t) { return t.toLowerCase() === g.term.toLowerCase(); }) || g.chapterNumber === ch.number;
      }).slice(0, 8);
      if (matching.length) {
        html += '<div class="callout"><div class="callout-label">Key Vocabulary</div>';
        matching.forEach(function (g) {
          html += '<div style="margin:8px 0"><strong>' + esc(g.term) + '</strong>: <span style="color:#C4C4C4">' + formatText(g.definition) + '</span></div>';
        });
        html += '</div>';
      }
    }

    if (ch.guide) {
      html += '<div class="callout" id="g-scratch"><div class="callout-label">Starting From Scratch</div>';
      ch.guide.fromScratch.forEach(function (p) { html += '<p>' + formatText(p) + '</p>'; });
      html += '<div style="margin-top:12px;padding-top:12px;border-top:1px solid #1E1E1E"><strong>Everyday Analogy:</strong> ' + formatText(ch.guide.analogy) + '</div></div>';
    }

    ch.sections.forEach(function (sec) {
      html += '<section id="s-' + esc(sec.id) + '" style="margin:28px 0"><h2 style="margin-bottom:12px">' + formatText(sec.title) + '</h2>';
      sec.paragraphs.forEach(function (p) { html += '<p>' + formatText(p) + '</p>'; });
      if (sec.keyPoints && sec.keyPoints.length) {
        html += '<div style="margin:14px 0">';
        sec.keyPoints.forEach(function (kp) {
          html += '<div class="step-item"><strong>' + formatText(kp.term) + '</strong> — ' + formatText(kp.detail) + '</div>';
        });
        html += '</div>';
      }
      if (sec.comparison) {
        html += '<div class="table-wrap"><table><thead><tr>' +
          sec.comparison.columns.map(function (c) { return '<th>' + formatText(c) + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          sec.comparison.rows.map(function (r) {
            return '<tr>' + r.map(function (cell) { return '<td>' + formatText(cell) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      }
      if (sec.principle) {
        html += '<div class="callout"><div class="callout-label">' + esc(sec.principle.label) + '</div>' +
          '<p style="margin:0;color:#EFEFEF">' + formatText(sec.principle.statement) + '</p>' +
          (sec.principle.attribution ? '<div style="margin-top:8px;font-size:12px;color:#8F8F8F">' + esc(sec.principle.attribution) + '</div>' : '') + '</div>';
      }
      html += '</section>';
    });

    if (ch.guide) {
      var we = ch.guide.workedExample;
      var shownCount = state.revealAllSteps ? we.steps.length : (state.revealedSteps > 0 ? state.revealedSteps : we.steps.length);
      html += '<div class="callout" id="g-example"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">' +
        '<div class="callout-label" style="margin:0">Worked Example</div>' +
        '<button class="btn" type="button" id="tryExampleBtn">' + (state.revealedSteps > 0 && !state.revealAllSteps ? 'Show next step' : 'Try step by step') + '</button></div>' +
        '<h3 style="font-size:15px;margin-bottom:8px">' + formatText(we.title) + '</h3>' +
        '<p>' + formatText(we.setup) + '</p>';
      we.steps.slice(0, shownCount).forEach(function (st, idx) {
        html += '<div class="step-item"><span style="color:#8F8F8F;font-size:12px">Step ' + (idx + 1) + '</span><div>' + formatText(st) + '</div></div>';
      });
      if (shownCount === we.steps.length) {
        html += '<p style="margin-top:12px;padding-top:10px;border-top:1px solid #1E1E1E;color:#EFEFEF"><strong>Result:</strong> ' + formatText(we.result) + '</p>';
      }
      html += '</div>';

      if (!state.fromScratch || state.showDeepDive) {
        html += '<div class="callout" id="g-deep"><div class="callout-label">Going Deeper</div>';
        ch.guide.deepDive.forEach(function (p) { html += '<p>' + formatText(p) + '</p>'; });
        html += '<div style="margin-top:12px;padding-top:12px;border-top:1px solid #1E1E1E"><strong>Common Pitfall:</strong> ' + formatText(ch.guide.commonPitfall) + '</div>';
        if (ch.guide.frontier) {
          html += '<div style="margin-top:10px"><strong>Open Frontier:</strong> ' + formatText(ch.guide.frontier) + '</div>';
        }
        html += '</div>';
      } else {
        html += '<div class="callout"><button class="btn" type="button" id="showDeepBtn">Reveal Going Deeper &amp; Formal Nuance</button></div>';
      }
    }

    var chQuiz = mod.quiz.filter(function (q) { return q.chapterNumber === ch.number; });
    if (chQuiz.length) {
      html += '<section id="g-quiz" style="margin-top:32px"><h2 style="margin-bottom:12px">Check Your Understanding</h2>' +
        renderQuizBlock(d.id, chQuiz) + '</section>';
    }

    html += '<hr class="divider" /><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px">' +
      (prev ? '<button class="btn" type="button" data-ch="' + esc(prev.id) + '">← Ch. ' + esc(prev.number) + ': ' + esc(prev.title) + '</button>' : '<span></span>') +
      (next ? '<button class="btn btn-primary" type="button" data-ch="' + esc(next.id) + '">Ch. ' + esc(next.number) + ': ' + esc(next.title) + ' →</button>' : '<span></span>') +
      '</div></div>';

    html += '<aside class="toc-rail"><div class="card"><div class="callout-label" style="margin-bottom:6px">On This Page</div><div class="toc-list">';
    if (ch.guide) html += '<a class="toc-link" href="#g-scratch">Starting From Scratch</a>';
    ch.sections.forEach(function (sec) {
      html += '<a class="toc-link" href="#s-' + esc(sec.id) + '">' + esc(sec.title) + '</a>';
    });
    if (ch.guide) {
      html += '<a class="toc-link" href="#g-example">Worked Example</a>';
      html += '<a class="toc-link" href="#g-deep">Going Deeper</a>';
    }
    if (chQuiz.length) html += '<a class="toc-link" href="#g-quiz">Self-Check Quiz</a>';
    html += '</div></div>';
    if (ch.thinkers && ch.thinkers.length) {
      html += '<div class="card" style="margin-top:12px"><div class="callout-label" style="margin-bottom:6px">Key Thinkers</div>';
      ch.thinkers.forEach(function (t) {
        html += '<div style="margin:8px 0;font-size:12px"><strong style="color:#EFEFEF">' + esc(t.name) + '</strong> <span style="color:#7F7F7F">(' + esc(t.years) + ')</span>' +
          '<div style="color:#A0A0A0">' + esc(t.contribution) + '</div></div>';
      });
      html += '</div>';
    }
    html += '</aside></div>';
    return html;
  }

  function render() {
    var root = document.getElementById('app');
    if (state.view === 'home') root.innerHTML = renderHome();
    else if (state.view === 'discipline') root.innerHTML = renderDiscipline();
    else root.innerHTML = renderChapter();

    var fi = document.getElementById('filterInput');
    if (fi) {
      fi.addEventListener('input', function (e) {
        var pos = e.target.selectionStart;
        state.filter = e.target.value;
        render();
        var nextFi = document.getElementById('filterInput');
        if (nextFi) { nextFi.focus(); nextFi.setSelectionRange(pos, pos); }
      });
    }
    root.querySelectorAll('[data-disc]').forEach(function (el) {
      el.addEventListener('click', function () { openDiscipline(el.getAttribute('data-disc'), 'chapters'); });
    });
    root.querySelectorAll('[data-tab]').forEach(function (el) {
      el.addEventListener('click', function () { state.tab = el.getAttribute('data-tab'); render(); });
    });
    root.querySelectorAll('[data-ch]').forEach(function (el) {
      el.addEventListener('click', function () { openChapter(state.disciplineId, el.getAttribute('data-ch')); });
    });
    root.querySelectorAll('[data-qkey]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.quizAnswers[el.getAttribute('data-qkey')] = Number(el.getAttribute('data-qopt'));
        render();
      });
    });
    var bh = document.getElementById('backHome');
    if (bh) bh.addEventListener('click', openHome);
    var bd = document.getElementById('backDisc');
    if (bd) bd.addEventListener('click', function () { openDiscipline(state.disciplineId, 'chapters'); });
    var ts = document.getElementById('toggleScratch');
    if (ts) ts.addEventListener('click', function () { state.fromScratch = !state.fromScratch; render(); });
    var tb = document.getElementById('toggleBook');
    if (tb) tb.addEventListener('click', function () { toggleMap(state.bookMap, BOOK_KEY, state.disciplineId, state.chapterId); });
    var tr = document.getElementById('toggleRead');
    if (tr) tr.addEventListener('click', function () { toggleMap(state.readMap, READ_KEY, state.disciplineId, state.chapterId); });
    var sd = document.getElementById('showDeepBtn');
    if (sd) sd.addEventListener('click', function () { state.showDeepDive = true; render(); });
    var te = document.getElementById('tryExampleBtn');
    if (te) te.addEventListener('click', function () {
      var mod = MOD_BY_ID[state.disciplineId];
      var ch = mod.chapters.find(function (c) { return c.id === state.chapterId; });
      var total = ch && ch.guide ? ch.guide.workedExample.steps.length : 1;
      if (state.revealedSteps === 0 || state.revealAllSteps) {
        state.revealAllSteps = false;
        state.revealedSteps = 1;
      } else if (state.revealedSteps < total) {
        state.revealedSteps++;
      } else {
        state.revealAllSteps = true;
      }
      render();
    });
  }

  var modal = document.getElementById('searchModal');
  var sInput = document.getElementById('searchInput');
  var sResults = document.getElementById('searchResults');
  function renderSearch(q) {
    var needle = String(q || '').trim().toLowerCase();
    var hits = needle
      ? SEARCH_INDEX.filter(function (it) { return it.text.indexOf(needle) !== -1; }).slice(0, 30)
      : SEARCH_INDEX.filter(function (it) { return it.kind === 'Discipline'; });
    sResults.innerHTML = hits.length
      ? hits.map(function (h, i) {
          return '<button class="search-row" type="button" data-hit="' + i + '">' +
            '<div style="font-size:11px;color:#858585">' + esc(h.kind) + ' · ' + esc(h.meta) + '</div>' +
            '<div style="font-size:14px;color:#EFEFEF">' + esc(h.title) + '</div></button>';
        }).join('')
      : '<div style="padding:24px;text-align:center;color:#858585;font-size:13px">No matches.</div>';
    sResults.querySelectorAll('[data-hit]').forEach(function (el) {
      el.addEventListener('click', function () {
        closeSearch();
        hits[Number(el.getAttribute('data-hit'))].go();
      });
    });
  }
  function openSearch() {
    modal.classList.remove('hidden');
    sInput.value = '';
    renderSearch('');
    setTimeout(function () { sInput.focus(); }, 20);
  }
  function closeSearch() { modal.classList.add('hidden'); }
  document.getElementById('homeBtn').addEventListener('click', openHome);
  document.getElementById('indexBtn').addEventListener('click', openHome);
  document.getElementById('searchBtn').addEventListener('click', openSearch);
  document.getElementById('closeSearchBtn').addEventListener('click', closeSearch);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeSearch(); });
  sInput.addEventListener('input', function (e) { renderSearch(e.target.value); });
  window.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') closeSearch();
  });

  render();
})();
</script>
</body>
</html>`;
}

/**
 * Bundles all 23 disciplines (307 chapters, guides, glossaries, catalogs, history, and quizzes)
 * into a single self-contained offline HTML file and triggers a cross-platform download
 * that works on desktop and mobile browsers without internet access.
 */
export async function downloadOfflineWebsite(
  onProgress?: (progress: OfflineExportProgress) => void
): Promise<{ filename: string; bytes: number }> {
  const manifests = getAllManifests();
  const total = manifests.length;
  const loaded: SerializedModule[] = [];

  for (let i = 0; i < total; i++) {
    const mod = await loadModule(manifests[i].disciplineId);
    if (mod) {
      loaded.push({
        disciplineId: mod.disciplineId,
        parts: mod.parts,
        chapters: mod.chapters,
        catalogs: mod.catalogs,
        timeline: mod.timeline,
        schools: mod.schools,
        glossary: mod.glossary,
        quiz: mod.quiz,
        catalogDisclaimer: mod.catalogDisclaimer,
      });
    }
    onProgress?.({ loaded: i + 1, total });
  }

  const html = buildOfflineHtml({
    exportedAt: new Date().toISOString().slice(0, 10),
    pillars: PILLARS,
    disciplines: DISCIPLINES,
    modules: loaded,
  });

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const filename = 'knowledge-db-offline.html';
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Keep object URL alive long enough for mobile Safari / Android downloads to finish.
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60_000);

  return { filename, bytes: blob.size };
}
