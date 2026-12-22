import { useState } from 'react';

export function PerspectiveVanishingModel() {
  const [horizonY, setHorizonY] = useState(95);
  const [vpX, setVpX] = useState(180);

  const corners: [number, number][] = [
    [20, 20],
    [340, 20],
    [20, 180],
    [340, 180],
    [90, 180],
    [270, 180],
  ];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Optical Geometry · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            One-Point Linear Perspective
          </h2>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-[#9A9A9A] tabular-nums">
          <label className="flex items-center gap-2">
            <span>Eye Level</span>
            <input type="range" min="40" max="150" value={horizonY} onChange={(e) => setHorizonY(Number(e.target.value))} className="w-20 accent-[#EFEFEF]" />
          </label>
          <label className="flex items-center gap-2">
            <span>VP X</span>
            <input type="range" min="90" max="270" value={vpX} onChange={(e) => setVpX(Number(e.target.value))} className="w-20 accent-[#EFEFEF]" />
          </label>
        </div>
      </div>

      <div className="border border-[#1A1A1A] bg-[#080808] p-4">
        <svg viewBox="0 0 360 190" className="w-full h-auto" role="img" aria-label="Interactive one-point perspective orthogonals converging on horizon vanishing point">
          <line x1="0" y1={horizonY} x2="360" y2={horizonY} stroke="#555555" strokeDasharray="4 3" />
          {corners.map(([x, y], i) => (
            <line key={i} x1={x} y1={y} x2={vpX} y2={horizonY} stroke="#2E2E2E" strokeWidth="1" />
          ))}
          <rect x={vpX - 42} y={horizonY - 26} width="84" height="52" fill="none" stroke="#EFEFEF" strokeWidth="1.2" />
          <line x1={vpX - 42} y1={horizonY - 26} x2={20} y2={20} stroke="#858585" />
          <line x1={vpX + 42} y1={horizonY - 26} x2={340} y2={20} stroke="#858585" />
          <line x1={vpX - 42} y1={horizonY + 26} x2={20} y2={180} stroke="#858585" />
          <line x1={vpX + 42} y1={horizonY + 26} x2={340} y2={180} stroke="#858585" />
          <circle cx={vpX} cy={horizonY} r="4" fill="#EFEFEF" />
          <text x="12" y={horizonY - 6} fontSize="9" fill="#858585">Horizon / Eye Level</text>
        </svg>
      </div>
    </div>
  );
}
