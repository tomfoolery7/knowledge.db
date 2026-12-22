import { useRef, useState } from 'react';

interface Trial {
  id: number;
  distance: number;
  width: number;
  idBits: number;
  measuredMs: number;
}

export function FittsLawModel() {
  const [distance, setDistance] = useState(240);
  const [width, setWidth] = useState(44);
  const [running, setRunning] = useState(false);
  const [targetSide, setTargetSide] = useState<'left' | 'right'>('right');
  const [trials, setTrials] = useState<Trial[]>([]);
  const startTimeRef = useRef<number | null>(null);

  // Shannon formulation: ID = log2(D / W + 1); classic Fitts: log2(2D / W)
  const indexDifficulty = Math.log2((2 * distance) / width);
  const aMs = 150;
  const bMs = 145;
  const predictedMs = aMs + bMs * Math.max(0.2, indexDifficulty);

  const center = 280;
  const halfD = distance / 2;
  const leftX = center - halfD;
  const rightX = center + halfD;
  const activeX = targetSide === 'left' ? leftX : rightX;
  const avgMs =
    trials.length > 0 ? trials.reduce((acc, t) => acc + t.measuredMs, 0) / trials.length : null;

  const handleTargetClick = () => {
    const now = performance.now();
    if (!running) {
      setRunning(true);
      startTimeRef.current = now;
      setTargetSide((s) => (s === 'left' ? 'right' : 'left'));
      return;
    }

    if (startTimeRef.current !== null) {
      const elapsed = now - startTimeRef.current;
      setTrials((prev) => [
        { id: prev.length + 1, distance, width, idBits: indexDifficulty, measuredMs: elapsed },
        ...prev.slice(0, 7),
      ]);
    }
    startTimeRef.current = now;
    setTargetSide((s) => (s === 'left' ? 'right' : 'left'));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Fitts’s Law Target Task</h3>
            <span className="font-sans tabular-nums text-xs text-[#9A9A9A]">
              ID = log₂(2D/W) = {indexDifficulty.toFixed(2)} bits
            </span>
          </div>

          <svg
            viewBox="0 0 560 220"
            className="w-full h-auto mt-6 select-none"
            role="img"
            aria-label="Interactive Fitts's law two-target pointing task with adjustable target distance and width"
          >
            {/* Distance bracket */}
            <line x1={leftX} x2={rightX} y1="36" y2="36" stroke="#333333" strokeWidth="1" />
            <line x1={leftX} x2={leftX} y1="30" y2="42" stroke="#555555" strokeWidth="1" />
            <line x1={rightX} x2={rightX} y1="30" y2="42" stroke="#555555" strokeWidth="1" />
            <rect x={center - 36} y="25" width="72" height="18" fill="#0D0D0D" />
            <text x={center} y="38" textAnchor="middle" fill="#9A9A9A" fontSize="10" fontFamily="DM Sans, sans-serif">
              D = {distance} px
            </text>

            {/* Baseline */}
            <line x1="28" x2="532" y1="118" y2="118" stroke="#1D1D1D" strokeWidth="1" />

            {/* Left target */}
            <rect
              x={leftX - width / 2}
              y={118 - 50}
              width={width}
              height={100}
              fill={targetSide === 'left' ? '#EFEFEF' : '#141414'}
              stroke={targetSide === 'left' ? '#EFEFEF' : '#333333'}
              strokeWidth="1.2"
              className="cursor-pointer transition-colors"
              onClick={targetSide === 'left' ? handleTargetClick : undefined}
            />

            {/* Right target */}
            <rect
              x={rightX - width / 2}
              y={118 - 50}
              width={width}
              height={100}
              fill={targetSide === 'right' ? '#EFEFEF' : '#141414'}
              stroke={targetSide === 'right' ? '#EFEFEF' : '#333333'}
              strokeWidth="1.2"
              className="cursor-pointer transition-colors"
              onClick={targetSide === 'right' ? handleTargetClick : undefined}
            />

            {/* Width label beneath active target */}
            <text x={activeX} y="190" textAnchor="middle" fill="#EFEFEF" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              {running ? 'Click active bar' : 'Click to begin'}
            </text>
            <text x={center} y="208" textAnchor="middle" fill="#858585" fontSize="9" fontFamily="DM Sans, sans-serif">
              Target width W = {width} px · Alternating movement between bars measures live MT
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Predicted MT</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{Math.round(predictedMs)} ms</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Your Mean MT</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">
              {avgMs === null ? '—' : `${Math.round(avgMs)} ms`}
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Difficulty (ID)</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{indexDifficulty.toFixed(2)} bits</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Recorded Clicks</div>
            <div className="text-sm font-medium text-[#B5B5B5] tabular-nums mt-0.5">{trials.length}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs text-[#858585] mb-2">Pointing Parameters</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Movement time scales linearly with log₂(2D/W). Doubling distance adds the same cost as halving target width.
          </p>
        </div>

        <div className="space-y-5 pt-5 border-t border-[#222222]">
          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="fitts-d" className="text-[#EFEFEF]">Target Distance (D)</label>
              <span className="tabular-nums text-[#B5B5B5]">{distance} px</span>
            </div>
            <input
              id="fitts-d"
              type="range"
              min={110}
              max={420}
              step={10}
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="fitts-w" className="text-[#EFEFEF]">Target Width (W)</label>
              <span className="tabular-nums text-[#B5B5B5]">{width} px</span>
            </div>
            <input
              id="fitts-w"
              type="range"
              min={14}
              max={86}
              step={2}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setTrials([]);
              setRunning(false);
              startTimeRef.current = null;
            }}
            className="w-full py-2 text-xs border border-[#2A2A2A] bg-[#141414] text-[#B5B5B5] hover:text-[#EFEFEF] hover:border-[#444444] transition-colors cursor-pointer"
          >
            Reset Trials
          </button>
        </div>

        <div className="pt-5 border-t border-[#222222] text-xs text-[#9A9A9A] leading-relaxed">
          Classic Fitts’s formulation MT = a + b · log₂(2D/W), plotted with illustrative constants a = 150 ms, b = 145 ms/bit (MacKenzie’s Shannon variant uses log₂(D/W + 1) to stay positive at tiny distances). Screen edges act as infinite-width targets, making edge menus fast to acquire.
        </div>
      </div>
    </div>
  );
}
