import { useState } from 'react';

export function StructureAgencyModel() {
  const [structuralWeight, setStructuralWeight] = useState(55);
  const agency = 100 - structuralWeight;

  const lens =
    structuralWeight > 70
      ? 'Structural Determinism: laws, class, and history strongly narrow available choices.'
      : structuralWeight < 30
        ? 'Voluntarist Agency: individual effort and strategy dominate life outcomes.'
        : 'Structuration Balance: agents act within constraining structures—and gradually reshape them.';

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Sociological Imagination · Ch. 01</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Structure–Agency Balance
          </h2>
        </div>
        <div className="text-xs tabular-nums text-[#C8C8C8]">Structure {structuralWeight}% · Agency {agency}%</div>
      </div>

      <div className="space-y-4">
        <div className="h-7 w-full flex border border-[#2C2C2C] overflow-hidden">
          <div className="h-full bg-[#EFEFEF]" style={{ width: `${structuralWeight}%` }} />
          <div className="h-full bg-[#1C1C1C]" style={{ width: `${agency}%` }} />
        </div>
        <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
          <div className="flex justify-between"><span>Weight on Structural Constraints</span><span className="text-[#EFEFEF] tabular-nums">{structuralWeight}%</span></div>
          <input type="range" min={10} max={90} step={5} value={structuralWeight} onChange={(e) => setStructuralWeight(Number(e.target.value))} className="mono-slider" />
        </label>
        <p className="text-xs text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">{lens}</p>
      </div>
    </div>
  );
}
