import { useState } from 'react';

type GestaltPrinciple = 'proximity' | 'similarity' | 'closure' | 'continuity' | 'figure-ground';

const PRINCIPLES: Record<
  GestaltPrinciple,
  { title: string; rule: string; note: string }
> = {
  proximity: {
    title: 'Proximity',
    rule: 'Elements placed close together fuse into unified perceptual clusters.',
    note: 'Decrease horizontal gap below vertical gap and the uniform grid abruptly snaps into columns; raise it and horizontal rows emerge.',
  },
  similarity: {
    title: 'Similarity',
    rule: 'Stimuli sharing visual weight, tone, or geometry read as belonging to one set.',
    note: 'Even with uniform spacing, alternating luminance turns a single grid into structured bands.',
  },
  closure: {
    title: 'Closure',
    rule: 'Visual cortex completes missing contours to recognize unified geometric wholes.',
    note: 'No complete circle exists in the drawing below, yet your mind constructs a crisp white disc bounded by notched sectors.',
  },
  continuity: {
    title: 'Continuity',
    rule: 'Elements arranged along smooth curves are parsed as unbroken intersecting paths.',
    note: 'The intersection reads as two graceful crossing arcs rather than four sharp right-angle corners.',
  },
  'figure-ground': {
    title: 'Figure–Ground',
    rule: 'Perception spontaneously partitions a scene into focal object and receding canvas.',
    note: 'Toggle polarity to notice how the same symmetrical geometry switches cleanly between positive silhouette and negative vessel.',
  },
};

export function GestaltModel() {
  const [principle, setPrinciple] = useState<GestaltPrinciple>('proximity');
  const [gapFactor, setGapFactor] = useState(32);
  const [inverted, setInverted] = useState(false);

  const active = PRINCIPLES[principle];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Gestalt Lab — {active.title}</h3>
            <span className="text-xs font-sans tabular-nums text-[#858585]">Pure vector perception canvas</span>
          </div>

          <div className="mt-6 flex items-center justify-center bg-[#080808] border border-[#1C1C1C] min-h-[280px] p-6">
            {principle === 'proximity' && (
              <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto" role="img" aria-label="Proximity dot matrix demonstration">
                {Array.from({ length: 4 }).map((_, r) =>
                  Array.from({ length: 6 }).map((__, c) => {
                    const colOffset = Math.floor(c / 2) * (gapFactor * 0.7);
                    const x = 66 + c * 42 + colOffset - gapFactor * 0.7;
                    const y = 44 + r * (42 + (50 - gapFactor) * 0.12);
                    return <circle key={`${r}-${c}`} cx={x} cy={y} r="7" fill="#EFEFEF" />;
                  })
                )}
              </svg>
            )}

            {principle === 'similarity' && (
              <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto" role="img" aria-label="Similarity grouping demonstration">
                {Array.from({ length: 4 }).map((_, r) =>
                  Array.from({ length: 6 }).map((__, c) => {
                    const x = 80 + c * 52;
                    const y = 44 + r * 44;
                    const isFilled = gapFactor > 40 ? c % 2 === 0 : r % 2 === 0;
                    return (
                      <circle
                        key={`${r}-${c}`}
                        cx={x}
                        cy={y}
                        r="9"
                        fill={isFilled ? '#EFEFEF' : '#1A1A1A'}
                        stroke="#EFEFEF"
                        strokeWidth={isFilled ? '0' : '1.25'}
                      />
                    );
                  })
                )}
              </svg>
            )}

            {principle === 'closure' && (
              <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto" role="img" aria-label="Closure illusory circle demonstration">
                {/* Four corner arcs forming illusory circle (Ehrenstein/Kanizsa-inspired) */}
                {[
                  { cx: 155, cy: 65, angle: 0 },
                  { cx: 265, cy: 65, angle: 90 },
                  { cx: 265, cy: 155, angle: 180 },
                  { cx: 155, cy: 155, angle: 270 },
                ].map((pos, idx) => (
                  <g key={idx} transform={`translate(${pos.cx}, ${pos.cy}) rotate(${pos.angle})`}>
                    <circle cx="0" cy="0" r="28" fill="#EFEFEF" />
                    <path
                      d={`M 0 0 L ${Math.max(18, gapFactor * 0.6)} 0 L ${Math.max(18, gapFactor * 0.6)} ${Math.max(18, gapFactor * 0.6)} L 0 ${Math.max(18, gapFactor * 0.6)} Z`}
                      fill="#080808"
                    />
                  </g>
                ))}
              </svg>
            )}

            {principle === 'continuity' && (
              <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto" role="img" aria-label="Continuity intersecting curve demonstration">
                <path
                  d={`M 50 175 C 140 ${175 - gapFactor * 1.4}, 260 ${55 + gapFactor * 0.8}, 370 45`}
                  fill="none"
                  stroke="#EFEFEF"
                  strokeWidth="2.5"
                />
                <path
                  d={`M 50 45 C 140 ${45 + gapFactor * 1.4}, 260 ${165 - gapFactor * 0.8}, 370 175`}
                  fill="none"
                  stroke="#666666"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <circle cx="210" cy="110" r="3.5" fill="#EFEFEF" />
              </svg>
            )}

            {principle === 'figure-ground' && (
              <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto" role="img" aria-label="Figure ground reversible geometry demonstration">
                <rect x="60" y="18" width="300" height="184" fill={inverted ? '#EFEFEF' : '#121212'} stroke="#2A2A2A" />
                {/* Classic symmetrical vessel / dual profiles silhouette */}
                <path
                  d="M 150 38 C 195 38, 185 78, 175 95 C 165 110, 198 118, 192 142 C 186 164, 155 168, 148 184 L 272 184 C 265 168, 234 164, 228 142 C 222 118, 255 110, 245 95 C 235 78, 225 38, 270 38 Z"
                  fill={inverted ? '#080808' : '#EFEFEF'}
                />
              </svg>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Perceptual Laws</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">{active.rule}</p>
        </div>

        <div className="divide-y divide-[#222222] border-y border-[#222222]">
          {(Object.keys(PRINCIPLES) as GestaltPrinciple[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setPrinciple(id)}
              className={`w-full text-left py-3 text-sm transition-colors cursor-pointer ${
                principle === id ? 'text-[#EFEFEF] font-medium' : 'text-[#858585] hover:text-[#CFCFCF]'
              }`}
            >
              {PRINCIPLES[id].title}
            </button>
          ))}
        </div>

        {principle !== 'figure-ground' ? (
          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="gestalt-param" className="text-[#EFEFEF]">
                {principle === 'similarity' ? 'Grouping Orientation' : 'Spatial Separation'}
              </label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{gapFactor}%</span>
            </div>
            <input
              id="gestalt-param"
              type="range"
              min={8}
              max={85}
              value={gapFactor}
              onChange={(e) => setGapFactor(Number(e.target.value))}
              className="mono-slider"
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setInverted((prev) => !prev)}
            className="w-full py-2.5 text-xs font-medium border border-[#333333] text-[#EFEFEF] hover:bg-[#EFEFEF] hover:text-[#080808] transition-colors cursor-pointer"
          >
            Invert Figure / Ground Polarity
          </button>
        )}

        <p className="text-xs text-[#858585] leading-relaxed">{active.note}</p>
      </div>
    </div>
  );
}
