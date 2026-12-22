import { useState } from 'react';

type ProjectionId = 'mercator' | 'equal-earth' | 'robinson';

const META: Record<ProjectionId, { name: string; preserves: string; distorts: string; areaNote: string }> = {
  mercator: {
    name: 'Mercator (Conformal)',
    preserves: 'Local angles & constant compass bearings',
    distorts: 'High-latitude area (sec²φ inflation)',
    areaNote: 'At 60° latitude, true area is magnified 4×; Greenland visually rivals Africa despite being 1/14 its size.',
  },
  'equal-earth': {
    name: 'Equal Earth (Equal-Area)',
    preserves: 'Exact proportional landmass area',
    distorts: 'Moderate shearing at high-latitude corners',
    areaNote: 'Every latitude band keeps true relative square kilometers—ideal for choropleths and global ratios.',
  },
  robinson: {
    name: 'Robinson (Compromise)',
    preserves: 'Neither strictly; balances both smoothly',
    distorts: 'Mild area inflation near poles, gentle shear',
    areaNote: 'Designed visually for general-reference world atlases where extreme errors hurt readability.',
  },
};

export function ProjectionTradeoffModel() {
  const [proj, setProj] = useState<ProjectionId>('mercator');
  const info = META[proj];
  const scale60 = proj === 'mercator' ? 22 : proj === 'robinson' ? 14 : 11;
  const shear = proj === 'equal-earth' ? -10 : proj === 'robinson' ? -5 : 0;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Tissot Indicatrix · Ch. 04</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Map Projection Distortion Trade-Off
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {(['mercator', 'equal-earth', 'robinson'] as ProjectionId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setProj(id)}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${
                proj === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A] hover:text-[#EFEFEF]'
              }`}
            >
              {id === 'mercator' ? 'Mercator' : id === 'equal-earth' ? 'Equal Earth' : 'Robinson'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 190" className="w-full h-auto" role="img" aria-label="Tissot distortion ellipses across latitude bands">
            <rect x="20" y="15" width="320" height="160" fill="none" stroke="#2A2A2A" strokeWidth="1" />
            <line x1="20" y1="95" x2="340" y2="95" stroke="#3A3A3A" strokeDasharray="3 3" />
            <line x1="20" y1="55" x2="340" y2="55" stroke="#222222" />
            <line x1="20" y1="135" x2="340" y2="135" stroke="#222222" />
            <text x="26" y="91" fontSize="9" fill="#7A7A7A">0°</text>
            <text x="26" y="51" fontSize="9" fill="#7A7A7A">60°N</text>
            <text x="26" y="131" fontSize="9" fill="#7A7A7A">60°S</text>

            {[80, 180, 280].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy={95} r={11} fill="none" stroke="#EFEFEF" strokeWidth="1.2" />
                <ellipse
                  cx={cx}
                  cy={55}
                  rx={scale60}
                  ry={proj === 'equal-earth' ? 11 * (11 / scale60) : scale60}
                  transform={`rotate(${cx === 80 ? shear : cx === 280 ? -shear : 0} ${cx} 55)`}
                  fill="rgba(239,239,239,0.08)"
                  stroke="#EFEFEF"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx={cx}
                  cy={135}
                  rx={scale60}
                  ry={proj === 'equal-earth' ? 11 * (11 / scale60) : scale60}
                  transform={`rotate(${cx === 80 ? -shear : cx === 280 ? shear : 0} ${cx} 135)`}
                  fill="rgba(239,239,239,0.08)"
                  stroke="#EFEFEF"
                  strokeWidth="1.2"
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{info.name}</div>
          <div className="border-t border-[#1A1A1A] pt-3 space-y-2">
            <div>
              <span className="text-[#7A7A7A]">Preserves: </span>
              <span className="text-[#D4D4D4]">{info.preserves}</span>
            </div>
            <div>
              <span className="text-[#7A7A7A]">Distorts: </span>
              <span className="text-[#D4D4D4]">{info.distorts}</span>
            </div>
            <p className="text-[#9A9A9A] leading-relaxed pt-1">{info.areaNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
