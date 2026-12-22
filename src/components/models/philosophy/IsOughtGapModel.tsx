import { useState } from 'react';

export function IsOughtGapModel() {
  const [hasBridge, setHasBridge] = useState(false);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Hume’s Guillotine · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Bridging the Is–Ought Gap
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setHasBridge((b) => !b)}
          className={`px-3 py-1.5 border text-xs cursor-pointer ${
            hasBridge ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#080808] text-[#EFEFEF] border-[#3A3A3A]'
          }`}
        >
          {hasBridge ? 'Bridge Value Active' : 'Insert Value Premise'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch text-xs">
        <div className="border border-[#1E1E1E] bg-[#080808] p-4 space-y-2">
          <div className="text-[#7A7A7A]">Premise 1 (Descriptive “Is”)</div>
          <div className="text-[#EFEFEF] leading-relaxed">Empirical fact observed by science, history, or measurement.</div>
        </div>
        <div className={`border p-4 space-y-2 ${hasBridge ? 'border-[#EFEFEF] bg-[#141414]' : 'border-dashed border-[#333333] bg-[#080808]'}`}>
          <div className="text-[#7A7A7A]">Premise 2 (Value Bridge)</div>
          <div className={hasBridge ? 'text-[#EFEFEF] leading-relaxed' : 'text-[#555555] italic leading-relaxed'}>
            {hasBridge
              ? 'Explicit normative premise (e.g., “Reducing preventable suffering is morally good”).'
              : 'Missing bridge — jumping directly from fact to duty commits Hume’s fallacy.'}
          </div>
        </div>
        <div className="border border-[#1E1E1E] bg-[#080808] p-4 space-y-2">
          <div className="text-[#7A7A7A]">Conclusion (Prescriptive “Ought”)</div>
          <div className={hasBridge ? 'text-[#EFEFEF] leading-relaxed' : 'text-[#8A8A8A] leading-relaxed'}>
            {hasBridge ? 'Valid action policy supported by both evidence and declared values.' : 'Unjustified leap unless underlying value assumption is stated openly.'}
          </div>
        </div>
      </div>
    </div>
  );
}
