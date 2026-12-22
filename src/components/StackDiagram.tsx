import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  DISCIPLINES,
  STACK_TIER_LABELS,
  getDisciplineById,
  getPillarById,
} from '../data/knowledgeMap';
import { hasModule } from '../data/modules';

interface StackDiagramProps {
  onOpenDiscipline: (disciplineId: string) => void;
  showFullPageHeader?: boolean;
}

interface PositionedNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  code: string;
  complete: boolean;
}

interface TierRow {
  tier: number;
  y: number;
  label: string;
}

const SHORT_NAMES: Record<string, string> = {
  'computer-science': 'Computer Sci.',
  'complex-systems': 'Complex Sys.',
  'earth-space': 'Earth & Space',
  engineering: 'Engineering',
  medicine: 'Medicine',
  environment: 'Env. & Agri.',
  sociology: 'Sociology & Anthro.',
  law: 'Politics & Law',
  geography: 'Geography & GIS',
  business: 'Business & Fin.',
  literature: 'Lit., Ling. & Media',
  religion: 'Religion & Myth',
};

export function StackDiagram({ onOpenDiscipline, showFullPageHeader = false }: StackDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(() => DISCIPLINES[0]?.id ?? 'mathematics');

  const { nodes, nodeMap, edges, rows, svgWidth, svgHeight } = useMemo(() => {
    const leftPad = 128;
    const rightPad = 24;
    const h = 42;
    const rowStep = 80;
    const topY = 32;

    const grouped = new Map<number, typeof DISCIPLINES>();
    for (const d of DISCIPLINES) {
      const list = grouped.get(d.stackTier) ?? [];
      list.push(d);
      grouped.set(d.stackTier, list);
    }

    const sortedTiers = Array.from(grouped.keys()).sort((a, b) => a - b);
    const maxCount = Math.max(1, ...Array.from(grouped.values()).map((list) => list.length));
    const svgW = Math.max(880, leftPad + rightPad + maxCount * 124 + Math.max(0, maxCount - 1) * 14);
    const usableW = svgW - leftPad - rightPad;

    const builtRows: TierRow[] = [];
    const builtNodes: PositionedNode[] = [];
    const map: Record<string, PositionedNode> = {};

    sortedTiers.forEach((tier, rowIdx) => {
      const y = topY + rowIdx * rowStep;
      const tierDisciplines = [...(grouped.get(tier) ?? [])].sort((a, b) =>
        a.code.localeCompare(b.code)
      );
      builtRows.push({
        tier,
        y,
        label: STACK_TIER_LABELS[tier] ?? `Tier ${tier}`,
      });

      const count = tierDisciplines.length;
      const maxNodeW = count === 1 ? 180 : count === 2 ? 176 : count >= 6 ? 124 : 148;
      const minGap = 12;
      const nodeW = Math.min(
        maxNodeW,
        Math.max(100, Math.floor((usableW - minGap * Math.max(0, count - 1)) / Math.max(1, count)))
      );
      const totalNodeW = nodeW * count;
      const gap = count <= 1 ? 0 : Math.min(26, (usableW - totalNodeW) / (count - 1));
      const rowTotalW = totalNodeW + gap * Math.max(0, count - 1);
      const startX = leftPad + (usableW - rowTotalW) / 2;

      tierDisciplines.forEach((d, idx) => {
        const pos: PositionedNode = {
          id: d.id,
          x: startX + idx * (nodeW + gap),
          y,
          w: nodeW,
          h,
          label: SHORT_NAMES[d.id] ?? d.name,
          code: d.code,
          complete: hasModule(d.id),
        };
        builtNodes.push(pos);
        map[d.id] = pos;
      });
    });

    const builtEdges: { from: string; to: string }[] = [];
    for (const d of DISCIPLINES) {
      for (const up of d.upstreamIds) {
        if (map[up] && map[d.id]) {
          builtEdges.push({ from: up, to: d.id });
        }
      }
    }

    const totalH = topY + Math.max(0, sortedTiers.length - 1) * rowStep + h + 30;
    return {
      nodes: builtNodes,
      nodeMap: map,
      edges: builtEdges,
      rows: builtRows,
      svgWidth: svgW,
      svgHeight: totalH,
    };
  }, []);

  const active = getDisciplineById(selectedId) ?? DISCIPLINES[0];
  const activePillar = getPillarById(active.pillarId);
  const isComplete = hasModule(active.id);
  const upstreamSet = new Set(active.upstreamIds);
  const downstreamSet = new Set(active.downstreamIds);

  return (
    <div className={showFullPageHeader ? 'max-w-[1440px] mx-auto px-6 lg:px-10 py-10 lg:py-14 space-y-8' : 'space-y-6'}>
      {showFullPageHeader && (
        <div className="pb-6 border-b border-[#1E1E1E]">
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#EFEFEF] tracking-tight">
            Dependency Stack
          </h1>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-9 border border-[#222222] rounded-lg bg-[#0B0B0B] p-4 sm:p-6 overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full min-w-[780px] h-auto"
            role="img"
            aria-label="Dependency stack linking all four knowledge pillars"
          >
            {rows.map((row) => (
              <g key={row.tier}>
                <line
                  x1={114}
                  x2={svgWidth - 18}
                  y1={row.y + 21}
                  y2={row.y + 21}
                  stroke="#151515"
                  strokeWidth="1"
                />
                <text
                  x={102}
                  y={row.y + 24}
                  textAnchor="end"
                  fill="#858585"
                  fontSize="10"
                  fontFamily="DM Sans, sans-serif"
                >
                  {row.label}
                </text>
              </g>
            ))}

            {edges.map(({ from, to }) => {
              const a = nodeMap[from];
              const b = nodeMap[to];
              if (!a || !b) return null;
              const isUpstream = to === selectedId;
              const isDownstream = from === selectedId;
              const highlighted = isUpstream || isDownstream;

              const x1 = a.x + a.w / 2;
              const x2 = b.x + b.w / 2;
              const sameRow = a.y === b.y;
              let dPath: string;
              if (sameRow) {
                const span = Math.abs(x2 - x1);
                const arch = Math.min(34, 16 + span * 0.045);
                const baseY = a.y + a.h;
                dPath = `M ${x1} ${baseY} C ${x1} ${baseY + arch}, ${x2} ${baseY + arch}, ${x2} ${baseY}`;
              } else {
                const goingDown = b.y > a.y;
                const y1 = goingDown ? a.y + a.h : a.y;
                const y2 = goingDown ? b.y : b.y + b.h;
                const midY = (y1 + y2) / 2;
                dPath = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
              }

              if (!highlighted) {
                if (sameRow) return null;
                return (
                  <path
                    key={`${from}-${to}`}
                    d={dPath}
                    fill="none"
                    stroke="#1D1D1D"
                    strokeWidth="0.9"
                  />
                );
              }

              return (
                <path
                  key={`${from}-${to}`}
                  d={dPath}
                  fill="none"
                  stroke={isDownstream ? '#EFEFEF' : '#9A9A9A'}
                  strokeWidth={isDownstream ? '1.5' : '1.25'}
                  strokeDasharray={isUpstream ? '4 3' : undefined}
                />
              );
            })}

            {nodes.map((node) => {
              const isSelected = node.id === selectedId;
              const isUp = upstreamSet.has(node.id);
              const isDown = downstreamSet.has(node.id);

              let fill = '#0F0F0F';
              let stroke = '#2C2C2C';
              let textColor = '#B8B8B8';

              if (isSelected) {
                fill = '#EFEFEF';
                stroke = '#FFFFFF';
                textColor = '#080808';
              } else if (isDown) {
                fill = '#1B1B1B';
                stroke = '#EFEFEF';
                textColor = '#EFEFEF';
              } else if (isUp) {
                fill = '#161616';
                stroke = '#9A9A9A';
                textColor = '#EFEFEF';
              } else if (node.complete) {
                fill = '#161616';
                stroke = '#8A8A8A';
                textColor = '#EFEFEF';
              }

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="cursor-pointer focus:outline-none"
                  aria-label={`${node.code} ${node.label}`}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx={6}
                    ry={6}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelected || node.complete ? '1.35' : '1'}
                    className="transition-colors duration-150"
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 16}
                    textAnchor="middle"
                    fill={isSelected ? '#555555' : '#858585'}
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {node.code}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 30}
                    textAnchor="middle"
                    fill={textColor}
                    fontSize="10.5"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight={isSelected || node.complete ? '600' : '400'}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Titles-Only Inspector */}
        <div className="lg:col-span-3 border border-[#222222] rounded-lg bg-[#0B0B0B] p-6 space-y-6">
          <div className="pb-4 border-b border-[#1E1E1E] space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#858585] tabular-nums">
              <span>{active.code} · {activePillar?.title}</span>
              {!isComplete && <span>Mapped</span>}
            </div>
            <h2 className="text-xl font-semibold text-[#EFEFEF] tracking-tight">{active.name}</h2>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <p className="text-[#858585] mb-2">Upstream</p>
              {active.upstreamIds.length === 0 ? (
                <p className="text-[#7A7A7A]">Root</p>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {active.upstreamIds.map((id) => {
                    const u = getDisciplineById(id);
                    if (!u) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSelectedId(id)}
                        className="text-left text-[#DCDCDC] hover:text-white cursor-pointer"
                      >
                        {u.code} · {u.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#1A1A1A]">
              <p className="text-[#858585] mb-2">Downstream</p>
              {active.downstreamIds.length === 0 ? (
                <p className="text-[#7A7A7A]">None</p>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {active.downstreamIds.map((id) => {
                    const down = getDisciplineById(id);
                    if (!down) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSelectedId(id)}
                        className="text-left text-[#DCDCDC] hover:text-white cursor-pointer"
                      >
                        {down.code} · {down.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenDiscipline(active.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-medium bg-[#EFEFEF] text-[#080808] hover:bg-white transition-colors cursor-pointer"
          >
            <span>Open {active.name}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
