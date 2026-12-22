import { useMemo, useState } from 'react';

interface TraitConfig {
  key: 'O' | 'C' | 'E' | 'A' | 'N';
  name: string;
  lowLabel: string;
  highLabel: string;
  lowNote: string;
  highNote: string;
}

const TRAITS: TraitConfig[] = [
  {
    key: 'O',
    name: 'Openness',
    lowLabel: 'Concrete / Pragmatic',
    highLabel: 'Abstract / Exploratory',
    lowNote: 'Favors proven methods, direct facts, and familiar structure.',
    highNote: 'Seeks conceptual novelty, aesthetics, and hypothetical ideas.',
  },
  {
    key: 'C',
    name: 'Conscientiousness',
    lowLabel: 'Flexible / Spontaneous',
    highLabel: 'Orderly / Disciplined',
    lowNote: 'Adapts improvisationally; less bound to rigid schedules.',
    highNote: 'Plans ahead, honors commitments, and delays impulse reliably.',
  },
  {
    key: 'E',
    name: 'Extraversion',
    lowLabel: 'Reserved / Solitary',
    highLabel: 'Energized / Assertive',
    lowNote: 'Recharges quietly in solitude and favors deep one-on-one ties.',
    highNote: 'Draws energy from groups, expressive dialogue, and stimulation.',
  },
  {
    key: 'A',
    name: 'Agreeableness',
    lowLabel: 'Candid / Skeptical',
    highLabel: 'Cooperative / Empathetic',
    lowNote: 'Prioritizes objective friction and firm boundaries over harmony.',
    highNote: 'Prioritizes warmth, mutual trust, and smooth collaboration.',
  },
  {
    key: 'N',
    name: 'Neuroticism',
    lowLabel: 'Composed / Even',
    highLabel: 'Vigilant / Sensitive',
    lowNote: 'Maintains steady baseline calm when confronting uncertainty.',
    highNote: 'Registers threat and emotional swings quickly and acutely.',
  },
];

export function BigFiveModel() {
  const [scores, setScores] = useState<Record<TraitConfig['key'], number>>({
    O: 72,
    C: 66,
    E: 38,
    A: 58,
    N: 42,
  });

  const radar = useMemo(() => {
    const cx = 180;
    const cy = 165;
    const maxR = 112;
    const count = TRAITS.length;

    const getPoint = (index: number, val: number) => {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      const r = (val / 100) * maxR;
      return {
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
      };
    };

    const rings = [25, 50, 75, 100].map((level) =>
      TRAITS.map((_, i) => {
        const p = getPoint(i, level);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ')
    );

    const axes = TRAITS.map((t, i) => {
      const outer = getPoint(i, 100);
      const labelPt = getPoint(i, 122);
      return { trait: t, outer, labelPt };
    });

    const dataPoints = TRAITS.map((t, i) => getPoint(i, scores[t.key]));
    const dataPolygon = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    return { cx, cy, rings, axes, dataPoints, dataPolygon };
  }, [scores]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-6">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8 flex flex-col items-center">
          <div className="w-full flex items-baseline justify-between pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Five-Factor Trait Geometry</h3>
            <span className="text-xs font-sans tabular-nums text-[#858585]">Educational continuum</span>
          </div>

          <svg
            viewBox="0 0 360 320"
            className="w-full max-w-[360px] h-auto mt-4"
            role="img"
            aria-label="Radar geometry showing Big Five personality trait scores"
          >
            {radar.rings.map((pts, idx) => (
              <polygon
                key={idx}
                points={pts}
                fill="none"
                stroke="#202020"
                strokeWidth="1"
              />
            ))}

            {radar.axes.map(({ trait, outer, labelPt }) => (
              <g key={trait.key}>
                <line x1={radar.cx} y1={radar.cy} x2={outer.x} y2={outer.y} stroke="#282828" strokeWidth="1" />
                <text
                  x={labelPt.x}
                  y={labelPt.y + 4}
                  textAnchor="middle"
                  fill="#B5B5B5"
                  fontSize="11"
                  fontFamily="DM Sans, sans-serif"
                >
                  {trait.name}
                </text>
              </g>
            ))}

            <polygon
              points={radar.dataPolygon}
              fill="#EFEFEF"
              fillOpacity="0.1"
              stroke="#EFEFEF"
              strokeWidth="1.5"
            />

            {radar.dataPoints.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r="3.5"
                fill="#EFEFEF"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-6">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Adjust Trait Percentiles</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Traits operate on continuous spectra rather than fixed personality boxes. Slide each factor to examine how behavioral tendencies shift smoothly between poles.
          </p>
        </div>

        <div className="divide-y divide-[#1E1E1E] border-y border-[#222222]">
          {TRAITS.map((trait) => {
            const val = scores[trait.key];
            const summary = val < 40 ? trait.lowNote : val > 60 ? trait.highNote : 'Balanced midpoint blending flexibility across both tendencies.';
            return (
              <div key={trait.key} className="py-4 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor={`trait-${trait.key}`} className="text-sm font-medium text-[#EFEFEF]">
                    {trait.name}
                  </label>
                  <span className="font-sans tabular-nums text-xs tabular-nums text-[#B5B5B5]">{val}th percentile</span>
                </div>
                <input
                  id={`trait-${trait.key}`}
                  type="range"
                  min={5}
                  max={95}
                  value={val}
                  onChange={(e) => setScores((prev) => ({ ...prev, [trait.key]: Number(e.target.value) }))}
                  className="mono-slider"
                />
                <div className="flex justify-between text-xs text-[#858585]">
                  <span>{trait.lowLabel}</span>
                  <span>{trait.highLabel}</span>
                </div>
                <p className="text-xs text-[#A5A5A5] leading-relaxed pt-0.5">{summary}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
