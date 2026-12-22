import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

type FilterMode = 'lowpass' | 'highpass';

export function RcFilterModel() {
  const [resistanceKOhm, setResistanceKOhm] = useState(10);
  const [capacitanceNF, setCapacitanceNF] = useState(15.9);
  const [mode, setMode] = useState<FilterMode>('lowpass');

  const r = resistanceKOhm * 1000;
  const c = capacitanceNF * 1e-9;
  const fc = 1 / (2 * Math.PI * r * c);

  const w = 440;
  const h = 200;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minExp = 1; // 10 Hz
  const maxExp = 6; // 1 MHz
  const minDb = -40;
  const maxDb = 5;

  const toX = (logF: number) => padL + ((logF - minExp) / (maxExp - minExp)) * plotW;
  const toY = (db: number) => padT + ((maxDb - db) / (maxDb - minDb)) * plotH;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const logF = minExp + (i / 140) * (maxExp - minExp);
      const f = Math.pow(10, logF);
      const ratio = f / fc;
      const mag =
        mode === 'lowpass'
          ? 1 / Math.sqrt(1 + ratio * ratio)
          : ratio / Math.sqrt(1 + ratio * ratio);
      const db = Math.max(minDb, 20 * Math.log10(mag));
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(logF).toFixed(1)} ${toY(db).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [fc, mode]);

  const fcLog = Math.log10(fc);
  const fcClamped = fcLog >= minExp && fcLog <= maxExp;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Signals &amp; Systems · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            First-Order RC Bode Magnitude
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Cutoff Frequency (−3 dB)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">
            {fc >= 1000 ? `${(fc / 1000).toFixed(2)} kHz` : `${fc.toFixed(0)} Hz`}
          </div>
        </div>
      </div>

      <MathBlock
        tex={
          mode === 'lowpass'
            ? `|H(j\\omega)| = \\frac{1}{\\sqrt{1 + (f/f_c)^2}}, \\quad f_c = \\frac{1}{2\\pi RC}`
            : `|H(j\\omega)| = \\frac{f/f_c}{\\sqrt{1 + (f/f_c)^2}}, \\quad f_c = \\frac{1}{2\\pi RC}`
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="First-order RC filter Bode magnitude plot">
            {[0, -10, -20, -30, -40].map((db) => (
              <g key={db}>
                <line x1={padL} y1={toY(db)} x2={w - padR} y2={toY(db)} stroke="#161616" />
                <text x={padL - 8} y={toY(db) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{db} dB</text>
              </g>
            ))}
            {[1, 2, 3, 4, 5, 6].map((e) => (
              <text key={e} x={toX(e)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">
                {e >= 3 ? `${Math.pow(10, e - 3)}k` : `${Math.pow(10, e)}`}
              </text>
            ))}
            <line x1={padL} y1={toY(-3)} x2={w - padR} y2={toY(-3)} stroke="#3A3A3A" strokeDasharray="3 3" />
            {fcClamped && (
              <>
                <line x1={toX(fcLog)} y1={padT} x2={toX(fcLog)} y2={h - padB} stroke="#444444" strokeDasharray="3 3" />
                <circle cx={toX(fcLog)} cy={toY(-3)} r="4" fill="#EFEFEF" />
              </>
            )}
            <path d={curvePath} fill="none" stroke="#EFEFEF" strokeWidth="2.2" />
            <text x={padL + plotW / 2} y={h - 4} textAnchor="middle" fontSize="9" fill="#7A7A7A">Frequency (Hz, log scale)</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {(['lowpass', 'highpass'] as FilterMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`py-2 text-xs font-medium border cursor-pointer ${
                  mode === m
                    ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]'
                    : 'bg-[#080808] text-[#EFEFEF] border-[#2C2C2C]'
                }`}
              >
                {m === 'lowpass' ? 'Low-Pass' : 'High-Pass'}
              </button>
            ))}
          </div>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span>Resistance (R)</span>
              <span className="text-[#EFEFEF]">{resistanceKOhm} kΩ</span>
            </div>
            <input type="range" min={1} max={100} step={1} value={resistanceKOhm} onChange={(e) => setResistanceKOhm(Number(e.target.value))} className="mono-slider" />
          </label>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span>Capacitance (C)</span>
              <span className="text-[#EFEFEF]">{capacitanceNF.toFixed(1)} nF</span>
            </div>
            <input type="range" min={1} max={100} step={0.5} value={capacitanceNF} onChange={(e) => setCapacitanceNF(Number(e.target.value))} className="mono-slider" />
          </label>

          <p className="text-xs text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">
            Slope approaches −20 dB/decade outside the passband; phase shifts 45° at <span className="text-[#EFEFEF]">fc</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
