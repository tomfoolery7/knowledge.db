import { useState } from 'react';

type Order = 1 | 2 | 3;

const ORDERS: Record<Order, { label: string; threshold: string; range: string; examples: string }> = {
  1: { label: 'Low-Order Center', threshold: 'Low (1k–5k residents)', range: 'Short (1–3 km walk/drive)', examples: 'Bakery, pharmacy, primary school, corner grocer' },
  2: { label: 'Middle-Order Town', threshold: 'Medium (20k–100k)', range: 'Moderate (15–30 km)', examples: 'Clinic, cinema, hardware depot, regional bank' },
  3: { label: 'High-Order Metropolis', threshold: 'High (1M+ catchment)', range: 'Long (100+ km / rail)', examples: 'Research hospital, opera, stock exchange, airport hub' },
};

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(' ');
}

export function CentralPlaceModel() {
  const [order, setOrder] = useState<Order>(2);
  const info = ORDERS[order];
  const centers: [number, number][] = [
    [180, 100],
    [180 + 78, 100],
    [180 - 78, 100],
    [180 + 39, 100 - 67.5],
    [180 - 39, 100 - 67.5],
    [180 + 39, 100 + 67.5],
    [180 - 39, 100 + 67.5],
  ];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Christaller Hierarchy · Ch. 09</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Central Place Hexagonal Market Grid
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {([1, 2, 3] as Order[]).map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setOrder(o)}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${
                order === o ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A] hover:text-[#EFEFEF]'
              }`}
            >
              Order {o}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Nested hexagonal market regions from Central Place Theory">
            {centers.map(([cx, cy], idx) => (
              <g key={idx}>
                <polygon
                  points={hexPoints(cx, cy, 42)}
                  fill={order === 1 || (order === 2 && idx === 0) ? 'rgba(239,239,239,0.06)' : 'none'}
                  stroke={order === 1 ? '#EFEFEF' : '#3A3A3A'}
                  strokeWidth={order === 1 ? 1.2 : 0.9}
                />
                <circle cx={cx} cy={cy} r={order === 1 ? 3 : 2} fill={idx === 0 ? '#EFEFEF' : '#7A7A7A'} />
              </g>
            ))}
            {order >= 2 && (
              <polygon
                points={hexPoints(180, 100, 74)}
                fill={order === 2 ? 'rgba(239,239,239,0.07)' : 'none'}
                stroke={order === 2 ? '#EFEFEF' : '#6A6A6A'}
                strokeWidth="1.5"
              />
            )}
            {order === 3 && (
              <polygon
                points={hexPoints(180, 100, 96)}
                fill="rgba(239,239,239,0.08)"
                stroke="#EFEFEF"
                strokeWidth="2"
              />
            )}
            <circle cx={180} cy={100} r={order === 3 ? 6 : 4} fill="#EFEFEF" />
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-3 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{info.label}</div>
          <div className="border-t border-[#1A1A1A] pt-3 space-y-2">
            <div><span className="text-[#7A7A7A]">Threshold: </span><span className="text-[#EFEFEF]">{info.threshold}</span></div>
            <div><span className="text-[#7A7A7A]">Range: </span><span className="text-[#EFEFEF]">{info.range}</span></div>
            <div><span className="text-[#7A7A7A]">Services: </span><span className="text-[#A8A8A8]">{info.examples}</span></div>
          </div>
          <p className="text-[#858585] leading-relaxed pt-2">
            Regular hexagons pack a flat market plain without circular unserved gaps, minimizing average buyer travel distance.
          </p>
        </div>
      </div>
    </div>
  );
}
