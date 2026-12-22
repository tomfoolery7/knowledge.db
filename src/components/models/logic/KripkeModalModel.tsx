import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

type WorldId = 0 | 1 | 2;
const COORDS: Record<WorldId, { x: number; y: number; label: string }> = {
  0: { x: 90, y: 120, label: 'w₀' },
  1: { x: 205, y: 55, label: 'w₁' },
  2: { x: 295, y: 145, label: 'w₂' },
};

export function KripkeModalModel() {
  const [pTrue, setPTrue] = useState<[boolean, boolean, boolean]>([true, true, false]);
  const [reflexive, setReflexive] = useState(true);
  const [symmetric, setSymmetric] = useState(false);
  const [transitive, setTransitive] = useState(true);

  const edges = useMemo(() => {
    const base: [WorldId, WorldId][] = [
      [0, 1],
      [1, 2],
    ];
    const adj: boolean[][] = [
      [false, false, false],
      [false, false, false],
      [false, false, false],
    ];
    for (const [a, b] of base) adj[a][b] = true;
    if (reflexive) for (let i = 0; i < 3; i++) adj[i][i] = true;
    if (symmetric) {
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (adj[i][j]) adj[j][i] = true;
    }
    if (transitive) {
      for (let k = 0; k < 3; k++) {
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            if (adj[i][k] && adj[k][j]) adj[i][j] = true;
          }
        }
      }
    }
    return adj;
  }, [reflexive, symmetric, transitive]);

  const evalBox = (fn: (w: WorldId) => boolean) => (w: WorldId) =>
    ([0, 1, 2] as WorldId[]).every((v) => !edges[w][v] || fn(v));
  const evalDiamond = (fn: (w: WorldId) => boolean) => (w: WorldId) =>
    ([0, 1, 2] as WorldId[]).some((v) => edges[w][v] && fn(v));

  const pAt = (w: WorldId) => pTrue[w];
  const boxP = evalBox(pAt);
  const diaP = evalDiamond(pAt);
  const boxBoxP = evalBox(boxP);
  const boxDiaP = evalBox(diaP);

  const systemName =
    reflexive && symmetric && transitive
      ? 'S5 (Equivalence)'
      : reflexive && transitive
        ? 'S4 (Preorder)'
        : reflexive && symmetric
          ? 'TB (Reflexive Symmetric)'
          : reflexive
            ? 'T (Reflexive)'
            : transitive
              ? 'K4 (Transitive)'
              : 'K (Base Frame)';

  const axiomRows = [
    { label: 'Axiom $T$: $\\square p \\to p$', holds: ([0, 1, 2] as WorldId[]).every((w) => !boxP(w) || pAt(w)) },
    { label: 'Axiom $4$: $\\square p \\to \\square\\square p$', holds: ([0, 1, 2] as WorldId[]).every((w) => !boxP(w) || boxBoxP(w)) },
    { label: 'Axiom $B$: $p \\to \\square\\diamond p$', holds: ([0, 1, 2] as WorldId[]).every((w) => !pAt(w) || boxDiaP(w)) },
    { label: 'Axiom $5$: $\\diamond p \\to \\square\\diamond p$', holds: ([0, 1, 2] as WorldId[]).every((w) => !diaP(w) || boxDiaP(w)) },
  ];

  const toggleWorld = (w: WorldId) =>
    setPTrue((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[w] = !next[w];
      return next;
    });

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Kripke Frame Explorer · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            {systemName}
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Reflexive', active: reflexive, toggle: () => setReflexive((v) => !v) },
            { label: 'Symmetric', active: symmetric, toggle: () => setSymmetric((v) => !v) },
            { label: 'Transitive', active: transitive, toggle: () => setTransitive((v) => !v) },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={btn.toggle}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                btn.active
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4 space-y-2">
          <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="Kripke possible worlds graph">
            <defs>
              <marker id="kripke-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 z" fill="#858585" />
              </marker>
            </defs>

            {/* Directed accessibility edges */}
            {([0, 1, 2] as WorldId[]).map((i) =>
              ([0, 1, 2] as WorldId[]).map((j) => {
                if (!edges[i][j]) return null;
                if (i === j) {
                  const c = COORDS[i];
                  return (
                    <path
                      key={`${i}-${j}`}
                      d={`M ${c.x - 14} ${c.y - 20} A 16 16 0 1 1 ${c.x + 14} ${c.y - 20}`}
                      fill="none"
                      stroke="#555555"
                      strokeWidth="1.2"
                      markerEnd="url(#kripke-arrow)"
                    />
                  );
                }
                const a = COORDS[i];
                const b = COORDS[j];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const dist = Math.hypot(dx, dy);
                const ux = dx / dist;
                const uy = dy / dist;
                const curve = i > j ? 18 : -10;
                const mx = (a.x + b.x) / 2 - uy * curve;
                const my = (a.y + b.y) / 2 + ux * curve;
                const ex = b.x - ux * 28;
                const ey = b.y - uy * 28;
                const sx = a.x + ux * 28;
                const sy = a.y + uy * 28;
                return (
                  <path
                    key={`${i}-${j}`}
                    d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`}
                    fill="none"
                    stroke="#666666"
                    strokeWidth="1.2"
                    markerEnd="url(#kripke-arrow)"
                  />
                );
              })
            )}

            {/* World nodes (click to toggle p) */}
            {([0, 1, 2] as WorldId[]).map((w) => {
              const c = COORDS[w];
              const isTrue = pTrue[w];
              return (
                <g key={w} onClick={() => toggleWorld(w)} className="cursor-pointer">
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r="24"
                    fill={isTrue ? '#EFEFEF' : '#0D0D0D'}
                    stroke="#EFEFEF"
                    strokeWidth="1.4"
                  />
                  <text
                    x={c.x}
                    y={c.y - 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={isTrue ? '#080808' : '#EFEFEF'}
                  >
                    {c.label}
                  </text>
                  <text
                    x={c.x}
                    y={c.y + 10}
                    textAnchor="middle"
                    fontSize="10"
                    fill={isTrue ? '#333333' : '#858585'}
                  >
                    {isTrue ? 'p' : '¬p'}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="text-[11px] text-[#7A7A7A] text-center">
            Click any world node to toggle whether <em>p</em> holds there.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E] text-xs font-sans tabular-nums">
            <div className="grid grid-cols-4 py-2 text-[#7A7A7A]">
              <span>World</span>
              <span><MathText text="$p$" /></span>
              <span><MathText text="$\square p$" /></span>
              <span><MathText text="$\diamond p$" /></span>
            </div>
            {([0, 1, 2] as WorldId[]).map((w) => (
              <div key={w} className="grid grid-cols-4 py-2.5 text-[#CFCFCF]">
                <span className="text-[#EFEFEF] font-medium">{COORDS[w].label}</span>
                <span>{pAt(w) ? 'T' : 'F'}</span>
                <span className={boxP(w) ? 'text-[#EFEFEF] font-medium' : 'text-[#7A7A7A]'}>
                  {boxP(w) ? 'T' : 'F'}
                </span>
                <span className={diaP(w) ? 'text-[#EFEFEF] font-medium' : 'text-[#7A7A7A]'}>
                  {diaP(w) ? 'T' : 'F'}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs text-[#858585]">Axiom Check on Current Model</p>
            {axiomRows.map((ax) => (
              <div key={ax.label} className="flex items-center justify-between text-xs py-1 border-b border-[#181818]">
                <span className="text-[#CFCFCF]"><MathText text={ax.label} /></span>
                <span className={ax.holds ? 'text-[#EFEFEF] font-medium' : 'text-[#7A7A7A]'}>
                  {ax.holds ? 'Holds' : 'Fails'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
