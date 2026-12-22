import { useState } from 'react';

export function EoqInventoryModel() {
  const [demand, setDemand] = useState(1200);
  const orderCost = 50;
  const holdCost = 6;
  const eoq = Math.round(Math.sqrt((2 * demand * orderCost) / holdCost));

  const qs = Array.from({ length: 24 }, (_, i) => 50 + i * 25);
  const maxC = 1400;
  const ordPts = qs.map((q, i) => `${40 + (i / 23) * 290},${160 - Math.min(130, (((demand / q) * orderCost) / maxC) * 130)}`).join(' ');
  const holdPts = qs.map((q, i) => `${40 + (i / 23) * 290},${160 - Math.min(130, (((q / 2) * holdCost) / maxC) * 130)}`).join(' ');
  const totPts = qs.map((q, i) => `${40 + (i / 23) * 290},${160 - Math.min(130, ((((demand / q) * orderCost + (q / 2) * holdCost) / maxC) * 130))}`).join(' ');

  const minTotal = Math.round((demand / eoq) * orderCost + (eoq / 2) * holdCost);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Inventory Optimization · Ch. 10</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Economic Order Quantity (EOQ)
          </h2>
        </div>
        <label className="text-xs text-[#9A9A9A] flex items-center gap-3 tabular-nums">
          <span>Annual Demand D = {demand}</span>
          <input type="range" min="400" max="2400" step="200" value={demand} onChange={(e) => setDemand(Number(e.target.value))} className="w-28 accent-[#EFEFEF]" />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 185" className="w-full h-auto" role="img" aria-label="Ordering cost, holding cost, and total EOQ cost curves">
            <line x1="40" y1="160" x2="335" y2="160" stroke="#333333" />
            <line x1="40" y1="25" x2="40" y2="160" stroke="#333333" />
            <polyline fill="none" stroke="#EFEFEF" strokeWidth="2" points={totPts} />
            <polyline fill="none" stroke="#9A9A9A" strokeWidth="1.2" strokeDasharray="4 3" points={ordPts} />
            <polyline fill="none" stroke="#666666" strokeWidth="1.2" strokeDasharray="2 2" points={holdPts} />
            <text x="190" y="176" textAnchor="middle" fontSize="9" fill="#7A7A7A">Order Batch Size Q</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs tabular-nums">
          <div className="grid grid-cols-2 gap-3">
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">Optimal Batch Q*</div>
              <div className="text-lg text-[#EFEFEF] mt-0.5">{eoq} units</div>
            </div>
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">Min Total Cost</div>
              <div className="text-lg text-[#EFEFEF] mt-0.5">${minTotal}/yr</div>
            </div>
          </div>
          <p className="text-[#9A9A9A] leading-relaxed">
            Total cost hits its minimum where annual ordering expense equals annual inventory holding cost.
          </p>
        </div>
      </div>
    </div>
  );
}
