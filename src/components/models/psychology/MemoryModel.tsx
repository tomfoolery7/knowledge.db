import { useMemo, useState } from 'react';

export function MemoryModel() {
  const [attention, setAttention] = useState(75);
  const [rehearsalDepth, setRehearsalDepth] = useState(60);
  const [spacedReviews, setSpacedReviews] = useState(2);

  const encodingEfficiency = useMemo(() => {
    return Math.round((attention * 0.45 + rehearsalDepth * 0.55) * 0.96);
  }, [attention, rehearsalDepth]);

  const retentionCurves = useMemo(() => {
    const width = 560;
    const height = 220;
    const padL = 42;
    const padR = 16;
    const padT = 16;
    const padB = 34;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;

    const totalDays = 30;
    const strengthBase = 1.6 + (rehearsalDepth / 100) * 6.4 + (attention / 100) * 2.5;
    const initial = Math.min(100, 48 + encodingEfficiency * 0.52);

    // Baseline single-pass curve
    const basePoints: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * totalDays;
      const pct = initial * Math.exp(-t / Math.max(1.2, strengthBase));
      const x = padL + (t / totalDays) * chartW;
      const y = padT + (1 - pct / 100) * chartH;
      basePoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    // Spaced retrieval curve
    const reviewDays: number[] = [];
    if (spacedReviews >= 1) reviewDays.push(2);
    if (spacedReviews >= 2) reviewDays.push(7);
    if (spacedReviews >= 3) reviewDays.push(16);
    if (spacedReviews >= 4) reviewDays.push(24);

    const spacedPoints: string[] = [];
    let currentAnchor = initial;
    let currentStrength = strengthBase;
    let lastReviewDay = 0;
    let day30Retention = 0;

    for (let step = 0; step <= 180; step++) {
      const t = (step / 180) * totalDays;
      for (const rd of reviewDays) {
        if (lastReviewDay < rd && t >= rd) {
          currentAnchor = Math.min(99, currentAnchor * 0.25 + 75);
          currentStrength = currentStrength * 1.9;
          lastReviewDay = rd;
        }
      }
      const elapsed = t - lastReviewDay;
      const pct = Math.max(0, Math.min(100, currentAnchor * Math.exp(-elapsed / currentStrength)));
      if (step === 180) day30Retention = Math.round(pct);
      const x = padL + (t / totalDays) * chartW;
      const y = padT + (1 - pct / 100) * chartH;
      spacedPoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const base30 = Math.round(initial * Math.exp(-totalDays / Math.max(1.2, strengthBase)));

    return {
      width,
      height,
      padL,
      padR,
      padT,
      padB,
      chartW,
      chartH,
      basePath: basePoints.join(' '),
      spacedPath: spacedPoints.join(' '),
      reviewDays,
      day30Retention,
      base30,
    };
  }, [attention, rehearsalDepth, spacedReviews, encodingEfficiency]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Interactive Stage */}
      <div className="lg:col-span-8 space-y-8">
        {/* Pipeline schematic */}
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Atkinson–Shiffrin Information Pipeline</h3>
            <span className="font-sans tabular-nums text-xs tabular-nums text-[#858585]">
              Estimated encoding: {encodingEfficiency}%
            </span>
          </div>

          <svg
            viewBox="0 0 640 128"
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Diagram of sensory memory, working memory, and long-term memory stores"
          >
            {/* Connecting lines */}
            <line x1="148" y1="58" x2="218" y2="58" stroke="#EFEFEF" strokeWidth={attention > 20 ? 1.5 : 0.7} strokeOpacity={0.25 + (attention / 100) * 0.75} />
            <polygon points="218,54 226,58 218,62" fill="#EFEFEF" fillOpacity={0.25 + (attention / 100) * 0.75} />

            <line x1="398" y1="58" x2="468" y2="58" stroke="#EFEFEF" strokeWidth={rehearsalDepth > 20 ? 1.5 : 0.7} strokeOpacity={0.25 + (rehearsalDepth / 100) * 0.75} />
            <polygon points="468,54 476,58 468,62" fill="#EFEFEF" fillOpacity={0.25 + (rehearsalDepth / 100) * 0.75} />

            {/* Retrieval return arc */}
            <path d="M 550 96 C 550 118, 312 118, 312 96" fill="none" stroke="#858585" strokeWidth="1" strokeDasharray="3 4" />
            <polygon points="308,100 312,92 316,100" fill="#858585" />
            <text x="431" y="121" textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              retrieval & reconsolidation
            </text>

            {/* Stage 1: Sensory */}
            <rect x="8" y="20" width="140" height="72" fill="#111111" stroke="#333333" strokeWidth="1" />
            <text x="78" y="46" textAnchor="middle" fill="#EFEFEF" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="500">
              Sensory Store
            </text>
            <text x="78" y="64" textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              0.25 – 3.0 s
            </text>
            <text x="78" y="80" textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Raw transduction
            </text>

            {/* Transfer label 1 */}
            <text x="186" y="46" textAnchor="middle" fill="#B5B5B5" fontSize="10" fontFamily="DM Sans, sans-serif">
              {attention}%
            </text>
            <text x="186" y="74" textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              attention
            </text>

            {/* Stage 2: Working */}
            <rect
              x="228"
              y="20"
              width="170"
              height="72"
              fill="#141414"
              stroke="#EFEFEF"
              strokeOpacity={0.3 + (attention / 100) * 0.7}
              strokeWidth="1"
            />
            <text x="313" y="46" textAnchor="middle" fill="#EFEFEF" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="500">
              Working Memory
            </text>
            <text x="313" y="64" textAnchor="middle" fill="#B5B5B5" fontSize="10" fontFamily="DM Sans, sans-serif">
              ~15–30 s · 4±1 chunks
            </text>
            <text x="313" y="80" textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Active manipulation
            </text>

            {/* Transfer label 2 */}
            <text x="436" y="46" textAnchor="middle" fill="#B5B5B5" fontSize="10" fontFamily="DM Sans, sans-serif">
              {rehearsalDepth}%
            </text>
            <text x="436" y="74" textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              elaboration
            </text>

            {/* Stage 3: Long-Term */}
            <rect
              x="478"
              y="20"
              width="154"
              height="72"
              fill="#141414"
              stroke="#EFEFEF"
              strokeOpacity={0.3 + (rehearsalDepth / 100) * 0.7}
              strokeWidth="1"
            />
            <text x="555" y="46" textAnchor="middle" fill="#EFEFEF" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="500">
              Long-Term Store
            </text>
            <text x="555" y="64" textAnchor="middle" fill="#B5B5B5" fontSize="10" fontFamily="DM Sans, sans-serif">
              days → decades
            </text>
            <text x="555" y="80" textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Consolidated network
            </text>
          </svg>
        </div>

        {/* Forgetting curve SVG */}
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Ebbinghaus Decay vs. Spaced Retrieval</h3>
            <div className="flex items-center gap-4 text-xs text-[#858585]">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-px bg-[#EFEFEF] inline-block" />
                Spaced ({retentionCurves.day30Retention}% at Day 30)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-px border-t border-dashed border-[#666666] inline-block" />
                Single pass ({retentionCurves.base30}%)
              </span>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${retentionCurves.width} ${retentionCurves.height}`}
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Retention curve over 30 days comparing single pass versus spaced retrieval"
          >
            {/* Horizontal grid lines */}
            {[0, 25, 50, 75, 100].map((val) => {
              const y = retentionCurves.padT + (1 - val / 100) * retentionCurves.chartH;
              return (
                <g key={val}>
                  <line
                    x1={retentionCurves.padL}
                    x2={retentionCurves.width - retentionCurves.padR}
                    y1={y}
                    y2={y}
                    stroke="#1F1F1F"
                    strokeWidth="1"
                  />
                  <text
                    x={retentionCurves.padL - 8}
                    y={y + 3}
                    textAnchor="end"
                    fill="#858585"
                    fontSize="10"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {val}%
                  </text>
                </g>
              );
            })}

            {/* Review tick marks */}
            {retentionCurves.reviewDays.map((day) => {
              const x = retentionCurves.padL + (day / 30) * retentionCurves.chartW;
              return (
                <line
                  key={day}
                  x1={x}
                  x2={x}
                  y1={retentionCurves.padT}
                  y2={retentionCurves.height - retentionCurves.padB}
                  stroke="#2A2A2A"
                  strokeDasharray="2 3"
                  strokeWidth="1"
                />
              );
            })}

            {/* X-axis labels */}
            {[0, 5, 10, 15, 20, 25, 30].map((day) => {
              const x = retentionCurves.padL + (day / 30) * retentionCurves.chartW;
              return (
                <text
                  key={day}
                  x={x}
                  y={retentionCurves.height - 10}
                  textAnchor="middle"
                  fill="#858585"
                  fontSize="10"
                  fontFamily="DM Sans, sans-serif"
                >
                  D{day}
                </text>
              );
            })}

            {/* Single-pass curve */}
            <polyline
              points={retentionCurves.basePath}
              fill="none"
              stroke="#666666"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />

            {/* Spaced retrieval curve */}
            <polyline
              points={retentionCurves.spacedPath}
              fill="none"
              stroke="#EFEFEF"
              strokeWidth="1.75"
            />
          </svg>
        </div>
      </div>

      {/* Controls Deck */}
      <div className="lg:col-span-4 space-y-8">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585] mb-2">Model Controls</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Adjust attentional gating, encoding depth, and retrieval spacing to see how fleeting sensory traces stabilize into durable long-term recall.
          </p>
        </div>

        <div className="space-y-6 pt-6 border-t border-[#222222]">
          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="mem-attention" className="text-[#EFEFEF]">Selective Attention</label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{attention}%</span>
            </div>
            <input
              id="mem-attention"
              type="range"
              min={10}
              max={100}
              value={attention}
              onChange={(e) => setAttention(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="mem-depth" className="text-[#EFEFEF]">Elaborative Encoding Depth</label>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{rehearsalDepth}%</span>
            </div>
            <input
              id="mem-depth"
              type="range"
              min={10}
              max={100}
              value={rehearsalDepth}
              onChange={(e) => setRehearsalDepth(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <span className="text-[#EFEFEF]">Spaced Retrieval Reviews</span>
              <span className="font-sans tabular-nums text-[#B5B5B5]">{spacedReviews} sessions</span>
            </div>
            <div className="grid grid-cols-5 gap-1 bg-[#141414] p-1 border border-[#242424]">
              {[0, 1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setSpacedReviews(n)}
                  className={`py-2 text-xs font-sans tabular-nums transition-colors cursor-pointer ${
                    spacedReviews === n
                      ? 'bg-[#EFEFEF] text-[#080808] font-medium'
                      : 'text-[#858585] hover:text-[#EFEFEF]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#222222] space-y-2 text-xs text-[#B5B5B5] leading-relaxed">
          <div className="flex justify-between py-2 border-b border-[#1A1A1A]">
            <span className="text-[#858585]">30-Day Recall (Single Pass)</span>
            <span className="font-sans tabular-nums text-[#EFEFEF]">{retentionCurves.base30}%</span>
          </div>
          <div className="flex justify-between py-2 border-b border-[#1A1A1A]">
            <span className="text-[#858585]">30-Day Recall (Spaced)</span>
            <span className="font-sans tabular-nums text-[#EFEFEF]">{retentionCurves.day30Retention}%</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[#858585]">Spacing Gain</span>
            <span className="font-sans tabular-nums text-[#EFEFEF]">
              +{Math.max(0, retentionCurves.day30Retention - retentionCurves.base30)} pts
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
