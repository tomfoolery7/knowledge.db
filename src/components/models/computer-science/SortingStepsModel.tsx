import { useMemo, useState } from 'react';

type Algo = 'insertion' | 'merge' | 'quick';

interface Frame {
  arr: number[];
  compare: [number, number] | null;
  comparisons: number;
  writes: number;
  note: string;
}

const PRESETS: Record<string, number[]> = {
  Mixed: [64, 22, 88, 14, 51, 36, 79, 29, 92, 43, 18, 69],
  Reversed: [95, 86, 78, 70, 62, 54, 46, 38, 30, 22, 14, 6],
  Nearly: [12, 20, 28, 36, 52, 44, 60, 68, 84, 76, 88, 96],
};

function recordFrames(algo: Algo, initial: number[]): Frame[] {
  const arr = [...initial];
  let comparisons = 0;
  let writes = 0;
  const frames: Frame[] = [{ arr: [...arr], compare: null, comparisons: 0, writes: 0, note: 'Initial array' }];

  const snap = (compare: [number, number] | null, note: string) => {
    frames.push({ arr: [...arr], compare, comparisons, writes, note });
  };

  if (algo === 'insertion') {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0) {
        comparisons++;
        snap([j, j + 1], `Compare ${arr[j]} with key ${key}`);
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          writes++;
          j--;
        } else break;
      }
      arr[j + 1] = key;
      writes++;
      snap([j + 1, i], `Insert ${key} at index ${j + 1}`);
    }
  } else if (algo === 'merge') {
    const mergeSort = (lo: number, hi: number) => {
      if (hi - lo <= 1) return;
      const mid = (lo + hi) >> 1;
      mergeSort(lo, mid);
      mergeSort(mid, hi);
      const merged: number[] = [];
      let i = lo;
      let j = mid;
      while (i < mid && j < hi) {
        comparisons++;
        snap([i, j], `Merge [${lo}..${mid - 1}] & [${mid}..${hi - 1}]`);
        if (arr[i] <= arr[j]) merged.push(arr[i++]);
        else merged.push(arr[j++]);
      }
      while (i < mid) merged.push(arr[i++]);
      while (j < hi) merged.push(arr[j++]);
      for (let k = 0; k < merged.length; k++) {
        arr[lo + k] = merged[k];
        writes++;
      }
      snap([lo, hi - 1], `Merged run [${lo}..${hi - 1}]`);
    };
    mergeSort(0, arr.length);
  } else {
    const qsort = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const pivot = arr[hi];
      let p = lo;
      for (let i = lo; i < hi; i++) {
        comparisons++;
        snap([i, hi], `Partition vs pivot ${pivot}`);
        if (arr[i] < pivot) {
          if (p !== i) {
            [arr[p], arr[i]] = [arr[i], arr[p]];
            writes += 2;
          }
          p++;
        }
      }
      if (p !== hi) {
        [arr[p], arr[hi]] = [arr[hi], arr[p]];
        writes += 2;
      }
      snap([p, hi], `Pivot ${pivot} settled at index ${p}`);
      qsort(lo, p - 1);
      qsort(p + 1, hi);
    };
    qsort(0, arr.length - 1);
  }

  snap(null, 'Sorted');
  return frames;
}

export function SortingStepsModel() {
  const [algo, setAlgo] = useState<Algo>('merge');
  const [preset, setPreset] = useState<string>('Mixed');
  const [step, setStep] = useState(0);

  const frames = useMemo(() => recordFrames(algo, PRESETS[preset]), [algo, preset]);
  const safeStep = Math.min(step, frames.length - 1);
  const frame = frames[safeStep];
  const totals = frames[frames.length - 1];

  const handleSelectAlgo = (a: Algo) => {
    setAlgo(a);
    setStep(0);
  };
  const handleSelectPreset = (p: string) => {
    setPreset(p);
    setStep(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">
              {algo === 'insertion' ? 'Insertion Sort' : algo === 'merge' ? 'Mergesort' : 'Quicksort (Lomuto)'}
            </h3>
            <span className="tabular-nums text-xs text-[#9A9A9A]">
              Step {safeStep} / {frames.length - 1} · {frame.note}
            </span>
          </div>

          <svg viewBox="0 0 560 220" className="w-full h-auto mt-6" role="img" aria-label="Sorting algorithm step-by-step bar visualization">
            {frame.arr.map((val, idx) => {
              const barW = 36;
              const gap = 8;
              const startX = 20;
              const x = startX + idx * (barW + gap);
              const bh = (val / 100) * 165;
              const y = 185 - bh;
              const active = frame.compare && (frame.compare[0] === idx || frame.compare[1] === idx);
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={bh}
                    fill={active ? '#EFEFEF' : '#3A3A3A'}
                    stroke={active ? '#EFEFEF' : '#5A5A5A'}
                    strokeWidth="1"
                  />
                  <text
                    x={x + barW / 2}
                    y={204}
                    textAnchor="middle"
                    fill={active ? '#EFEFEF' : '#858585'}
                    fontSize="10"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Comparisons (Total)</div>
            <div className="text-2xl text-[#EFEFEF] tabular-nums mt-1">
              {frame.comparisons} <span className="text-xs text-[#7A7A7A]">/ {totals.comparisons}</span>
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Array Writes (Total)</div>
            <div className="text-2xl text-[#B5B5B5] tabular-nums mt-1">
              {frame.writes} <span className="text-xs text-[#7A7A7A]">/ {totals.writes}</span>
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Stability</div>
            <div className="text-2xl text-[#EFEFEF] mt-1">{algo === 'quick' ? 'Unstable' : 'Stable'}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="space-y-4">
          <span className="text-xs text-[#EFEFEF] block">Algorithm</span>
          <div className="grid grid-cols-3 gap-1 bg-[#141414] p-1 border border-[#242424]">
            {(['insertion', 'merge', 'quick'] as Algo[]).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => handleSelectAlgo(a)}
                className={`py-2 text-xs capitalize cursor-pointer transition-colors ${
                  algo === a ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-5 border-t border-[#222222]">
          <span className="text-xs text-[#EFEFEF] block">Input Order</span>
          <div className="grid grid-cols-3 gap-1 bg-[#141414] p-1 border border-[#242424]">
            {Object.keys(PRESETS).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSelectPreset(p)}
                className={`py-2 text-xs cursor-pointer transition-colors ${
                  preset === p ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-5 border-t border-[#222222]">
          <div className="flex justify-between text-xs">
            <label htmlFor="sort-step" className="text-[#EFEFEF]">Trace Step</label>
            <span className="tabular-nums text-[#B5B5B5]">{safeStep} / {frames.length - 1}</span>
          </div>
          <input
            id="sort-step"
            type="range"
            min={0}
            max={frames.length - 1}
            value={safeStep}
            onChange={(e) => setStep(Number(e.target.value))}
            className="mono-slider"
          />
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="flex-1 py-2 text-xs border border-[#2E2E2E] text-[#EFEFEF] hover:border-[#EFEFEF] cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(frames.length - 1, s + 1))}
              className="flex-1 py-2 text-xs bg-[#EFEFEF] text-[#080808] font-medium hover:bg-white cursor-pointer"
            >
              Next Step
            </button>
          </div>
        </div>

        <p className="text-xs text-[#9A9A9A] leading-relaxed pt-4 border-t border-[#222222]">
          Switch to <span className="text-[#EFEFEF]">Nearly</span> sorted to see Insertion Sort drop toward O(n) comparisons—the exact property Timsort exploits. Switch to <span className="text-[#EFEFEF]">Reversed</span> to watch naive last-element Quicksort degrade sharply.
        </p>
      </div>
    </div>
  );
}
