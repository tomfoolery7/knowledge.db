import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function PidRobotModel() {
  const [targetX, setTargetX] = useState(1.1);
  const [targetY, setTargetY] = useState(0.8);
  const [elbowUp, setElbowUp] = useState(false);

  const l1 = 1.0;
  const l2 = 0.85;
  const distSq = targetX * targetX + targetY * targetY;
  const dist = Math.sqrt(distSq);
  const maxReach = l1 + l2 - 0.01;
  const minReach = Math.abs(l1 - l2) + 0.01;
  const clampedDist = Math.min(maxReach, Math.max(minReach, dist));
  const reachable = dist <= l1 + l2 && dist >= Math.abs(l1 - l2);

  const tx = (targetX / Math.max(0.001, dist)) * clampedDist;
  const ty = (targetY / Math.max(0.001, dist)) * clampedDist;

  const cosT2 = Math.max(-1, Math.min(1, (tx * tx + ty * ty - l1 * l1 - l2 * l2) / (2 * l1 * l2)));
  const t2 = (elbowUp ? -1 : 1) * Math.acos(cosT2);
  const t1 = Math.atan2(ty, tx) - Math.atan2(l2 * Math.sin(t2), l1 + l2 * Math.cos(t2));

  const j1x = l1 * Math.cos(t1);
  const j1y = l1 * Math.sin(t1);
  const ex = j1x + l2 * Math.cos(t1 + t2);
  const ey = j1y + l2 * Math.sin(t1 + t2);

  const w = 360;
  const h = 230;
  const ox = 110;
  const oy = 185;
  const scale = 88;
  const sx = (x: number) => ox + x * scale;
  const sy = (y: number) => oy - y * scale;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Robotics &amp; Control · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            2-Link Inverse Kinematics
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Status</div>
          <div className="text-lg font-medium text-[#EFEFEF]">{reachable ? 'In Workspace' : 'Clamped Reach'}</div>
        </div>
      </div>

      <MathBlock tex={`\\theta_2 = \\pm\\arccos\\!\\left(\\frac{x^2 + y^2 - L_1^2 - L_2^2}{2 L_1 L_2}\\right)`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4 flex justify-center">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-[380px] h-auto" role="img" aria-label="Planar two-link robot inverse kinematics">
            {/* Workspace boundary */}
            <circle cx={ox} cy={oy} r={(l1 + l2) * scale} fill="none" stroke="#1E1E1E" strokeDasharray="3 3" />
            <line x1={20} y1={oy} x2={w - 16} y2={oy} stroke="#1E1E1E" />
            <line x1={ox} y1={16} x2={ox} y2={h - 14} stroke="#1E1E1E" />

            {/* Robot links */}
            <line x1={sx(0)} y1={sy(0)} x2={sx(j1x)} y2={sy(j1y)} stroke="#EFEFEF" strokeWidth="5" strokeLinecap="round" />
            <line x1={sx(j1x)} y1={sy(j1y)} x2={sx(ex)} y2={sy(ey)} stroke="#B8B8B8" strokeWidth="4" strokeLinecap="round" />

            {/* Joints */}
            <circle cx={sx(0)} cy={sy(0)} r="6" fill="#080808" stroke="#EFEFEF" strokeWidth="2" />
            <circle cx={sx(j1x)} cy={sy(j1y)} r="5" fill="#080808" stroke="#EFEFEF" strokeWidth="2" />
            <circle cx={sx(ex)} cy={sy(ey)} r="4" fill="#EFEFEF" />

            {/* Desired target crosshair */}
            <circle cx={sx(targetX)} cy={sy(targetY)} r="6" fill="none" stroke="#7A7A7A" strokeDasharray="2 2" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <button
            type="button"
            onClick={() => setElbowUp((v) => !v)}
            className="w-full py-2 text-xs font-medium border border-[#333333] bg-[#080808] text-[#EFEFEF] hover:bg-[#141414] cursor-pointer"
          >
            Configuration: {elbowUp ? 'Elbow-Up (−θ₂)' : 'Elbow-Down (+θ₂)'}
          </button>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Target X</span><span className="text-[#EFEFEF]">{targetX.toFixed(2)} m</span></div>
            <input type="range" min={-0.6} max={1.85} step={0.05} value={targetX} onChange={(e) => setTargetX(Number(e.target.value))} className="mono-slider" />
          </label>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Target Y</span><span className="text-[#EFEFEF]">{targetY.toFixed(2)} m</span></div>
            <input type="range" min={0.05} max={1.85} step={0.05} value={targetY} onChange={(e) => setTargetY(Number(e.target.value))} className="mono-slider" />
          </label>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1A1A1A] text-xs tabular-nums">
            <div>
              <div className="text-[#7A7A7A]">Shoulder θ₁</div>
              <div className="text-[#EFEFEF] font-medium mt-0.5">{((t1 * 180) / Math.PI).toFixed(1)}°</div>
            </div>
            <div>
              <div className="text-[#7A7A7A]">Elbow θ₂</div>
              <div className="text-[#EFEFEF] font-medium mt-0.5">{((t2 * 180) / Math.PI).toFixed(1)}°</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
