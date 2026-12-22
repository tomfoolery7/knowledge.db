import { useMemo, useState } from 'react';

type SearchAlgo = 'bfs' | 'dfs' | 'astar';

const COLS = 12;
const ROWS = 8;
const START = 1 * COLS + 1;
const GOAL = 6 * COLS + 10;

const DEFAULT_WALLS = new Set<number>([
  1 * COLS + 4,
  2 * COLS + 4,
  3 * COLS + 4,
  4 * COLS + 4,
  5 * COLS + 4,
  5 * COLS + 5,
  5 * COLS + 6,
  2 * COLS + 7,
  3 * COLS + 7,
  4 * COLS + 7,
  5 * COLS + 7,
]);

function solve(algo: SearchAlgo, walls: Set<number>) {
  const visitedOrder: number[] = [];
  const cameFrom = new Map<number, number>();
  const gScore = new Map<number, number>([[START, 0]]);
  const seen = new Set<number>();

  const manhattan = (a: number, b: number) =>
    Math.abs(Math.floor(a / COLS) - Math.floor(b / COLS)) + Math.abs((a % COLS) - (b % COLS));

  const neighbors = (idx: number) => {
    const r = Math.floor(idx / COLS);
    const c = idx % COLS;
    const out: number[] = [];
    for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const nr = r + dr;
      const nc = c + dc;
      const ni = nr * COLS + nc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !walls.has(ni)) out.push(ni);
    }
    return out;
  };

  if (algo === 'bfs') {
    const queue = [START];
    seen.add(START);
    while (queue.length > 0) {
      const cur = queue.shift()!;
      visitedOrder.push(cur);
      if (cur === GOAL) break;
      for (const n of neighbors(cur)) {
        if (!seen.has(n)) {
          seen.add(n);
          cameFrom.set(n, cur);
          queue.push(n);
        }
      }
    }
  } else if (algo === 'dfs') {
    const stack: [number, number | null][] = [[START, null]];
    while (stack.length > 0) {
      const [cur, parent] = stack.pop()!;
      if (seen.has(cur)) continue;
      seen.add(cur);
      if (parent !== null) cameFrom.set(cur, parent);
      visitedOrder.push(cur);
      if (cur === GOAL) break;
      for (const n of neighbors(cur).reverse()) {
        if (!seen.has(n)) {
          stack.push([n, cur]);
        }
      }
    }
  } else {
    const open: number[] = [START];
    const inOpen = new Set<number>([START]);
    while (open.length > 0) {
      open.sort((a, b) => (gScore.get(a)! + manhattan(a, GOAL)) - (gScore.get(b)! + manhattan(b, GOAL)));
      const cur = open.shift()!;
      inOpen.delete(cur);
      if (seen.has(cur)) continue;
      seen.add(cur);
      visitedOrder.push(cur);
      if (cur === GOAL) break;
      for (const n of neighbors(cur)) {
        const tentative = (gScore.get(cur) ?? Infinity) + 1;
        if (tentative < (gScore.get(n) ?? Infinity)) {
          cameFrom.set(n, cur);
          gScore.set(n, tentative);
          if (!inOpen.has(n)) {
            open.push(n);
            inOpen.add(n);
          }
        }
      }
    }
  }

  const path = new Set<number>();
  if (cameFrom.has(GOAL)) {
    let cur = GOAL;
    path.add(cur);
    while (cur !== START && cameFrom.has(cur)) {
      cur = cameFrom.get(cur)!;
      path.add(cur);
    }
  }

  return { visitedOrder, visitedSet: new Set(visitedOrder), path, pathLen: path.size > 0 ? path.size - 1 : 0 };
}

export function GraphSearchModel() {
  const [algo, setAlgo] = useState<SearchAlgo>('astar');
  const [walls, setWalls] = useState<Set<number>>(() => new Set(DEFAULT_WALLS));

  const res = useMemo(() => solve(algo, walls), [algo, walls]);

  const toggleWall = (idx: number) => {
    if (idx === START || idx === GOAL) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const cell = 38;
  const gap = 3;
  const w = COLS * (cell + gap) - gap;
  const h = ROWS * (cell + gap) - gap;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">
              {algo === 'bfs' ? 'Breadth-First Search' : algo === 'dfs' ? 'Depth-First Search' : 'A* Heuristic Search'}
            </h3>
            <span className="text-xs text-[#9A9A9A]">Click any cell to toggle walls</span>
          </div>

          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto mt-6" role="img" aria-label="Interactive grid comparing BFS, DFS, and A* graph search">
            {Array.from({ length: ROWS * COLS }, (_, idx) => {
              const r = Math.floor(idx / COLS);
              const c = idx % COLS;
              const x = c * (cell + gap);
              const y = r * (cell + gap);
              const isStart = idx === START;
              const isGoal = idx === GOAL;
              const isWall = walls.has(idx);
              const isPath = res.path.has(idx);
              const isVisited = res.visitedSet.has(idx);

              let fill = '#121212';
              let stroke = '#222222';
              if (isWall) { fill = '#303030'; stroke = '#484848'; }
              else if (isStart || isGoal) { fill = '#EFEFEF'; stroke = '#EFEFEF'; }
              else if (isPath) { fill = '#CCCCCC'; stroke = '#EFEFEF'; }
              else if (isVisited) { fill = '#222222'; stroke = '#3A3A3A'; }

              return (
                <g key={idx} onClick={() => toggleWall(idx)} className={isStart || isGoal ? '' : 'cursor-pointer'}>
                  <rect x={x} y={y} width={cell} height={cell} fill={fill} stroke={stroke} strokeWidth="1" />
                  {(isStart || isGoal) && (
                    <text
                      x={x + cell / 2}
                      y={y + cell / 2 + 4}
                      textAnchor="middle"
                      fill="#080808"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="DM Sans, sans-serif"
                    >
                      {isStart ? 'S' : 'G'}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Nodes Expanded</div>
            <div className="text-2xl text-[#EFEFEF] tabular-nums mt-1">{res.visitedOrder.length}</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Path Length</div>
            <div className="text-2xl text-[#B5B5B5] tabular-nums mt-1">{res.pathLen > 0 ? res.pathLen : 'Blocked'}</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Shortest Guarantee</div>
            <div className="text-2xl text-[#EFEFEF] mt-1">{algo === 'dfs' ? 'No' : 'Yes'}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="space-y-4">
          <span className="text-xs text-[#EFEFEF] block">Search Strategy</span>
          <div className="grid grid-cols-3 gap-1 bg-[#141414] p-1 border border-[#242424]">
            {([
              ['bfs', 'BFS'],
              ['dfs', 'DFS'],
              ['astar', 'A*'],
            ] as [SearchAlgo, string][]).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setAlgo(id)}
                className={`py-2 text-xs cursor-pointer transition-colors ${
                  algo === id ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setWalls(new Set(DEFAULT_WALLS))}
          className="w-full py-2 text-xs border border-[#2E2E2E] text-[#EFEFEF] hover:border-[#EFEFEF] cursor-pointer"
        >
          Reset Obstacle Map
        </button>

        <div className="pt-5 border-t border-[#222222] space-y-2 text-xs text-[#9A9A9A] leading-relaxed">
          <p><span className="text-[#EFEFEF]">BFS</span> radiates evenly—always optimal on unweighted edges, yet explores blindly away from the goal.</p>
          <p><span className="text-[#EFEFEF]">DFS</span> dives deep along a single corridor—tiny memory, zero shortest-path guarantee.</p>
          <p><span className="text-[#EFEFEF]">A*</span> pairs actual distance g(n) with Manhattan estimate h(n), expanding sharply fewer cells while staying optimal.</p>
        </div>
      </div>
    </div>
  );
}
