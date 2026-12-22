import { useState } from 'react';

type TxId = 'seed' | 'debt' | 'sale' | 'repay';

const TXS: Record<TxId, { label: string; assets: number; liabilities: number; equity: number; desc: string }> = {
  seed: { label: 'Issue Equity (+100)', assets: 100, liabilities: 0, equity: 100, desc: 'Founders invest cash: Cash rises +100, Equity rises +100.' },
  debt: { label: 'Bank Loan (+80)', assets: 80, liabilities: 80, equity: 0, desc: 'Borrow cash: Cash rises +80, Debt rises +80.' },
  sale: { label: 'Profitable Sale (+40)', assets: 40, liabilities: 0, equity: 40, desc: 'Cash revenue exceeds cost by 40: Retained Earnings rises +40.' },
  repay: { label: 'Repay Loan (−50)', assets: -50, liabilities: -50, equity: 0, desc: 'Cash pays down principal: Cash drops −50, Debt drops −50.' },
};

export function AccountingEquationModel() {
  const [assets, setAssets] = useState(200);
  const [liabilities, setLiabilities] = useState(80);
  const [equity, setEquity] = useState(120);
  const [last, setLast] = useState('Balanced baseline: Assets (200) = Liabilities (80) + Equity (120).');

  const apply = (id: TxId) => {
    const t = TXS[id];
    if (assets + t.assets < 0 || liabilities + t.liabilities < 0) return;
    setAssets((a) => a + t.assets);
    setLiabilities((l) => l + t.liabilities);
    setEquity((e) => e + t.equity);
    setLast(t.desc);
  };

  const reset = () => {
    setAssets(200);
    setLiabilities(80);
    setEquity(120);
    setLast('Reset to balanced baseline.');
  };

  const max = Math.max(assets, 260);
  const aH = Math.min(130, (assets / max) * 130);
  const lH = Math.min(130, (liabilities / max) * 130);
  const eH = Math.min(130, (equity / max) * 130);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Double-Entry Ledger · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Assets = Liabilities + Equity
          </h2>
        </div>
        <button
          type="button"
          onClick={reset}
          className="px-3 py-1.5 border border-[#2A2A2A] text-xs text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 320 175" className="w-full h-auto" role="img" aria-label="Double entry balance sheet bar equilibrium">
            <line x1="30" y1="150" x2="290" y2="150" stroke="#333333" />
            <rect x="65" y={150 - aH} width="72" height={aH} fill="#EFEFEF" />
            <text x="101" y={142 - aH} textAnchor="middle" fontSize="10" fill="#EFEFEF">{assets}</text>
            <text x="101" y="166" textAnchor="middle" fontSize="9.5" fill="#9A9A9A">Assets</text>

            <rect x="180" y={150 - eH} width="72" height={eH} fill="#4A4A4A" stroke="#EFEFEF" strokeWidth="1" />
            <rect x="180" y={150 - eH - lH} width="72" height={lH} fill="#1E1E1E" stroke="#9A9A9A" strokeWidth="1" />
            <text x="216" y={142 - eH - lH} textAnchor="middle" fontSize="10" fill="#EFEFEF">{liabilities + equity}</text>
            <text x="216" y="166" textAnchor="middle" fontSize="9.5" fill="#9A9A9A">Liab ({liabilities}) + Eq ({equity})</text>
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(TXS) as TxId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => apply(id)}
                className="border border-[#2A2A2A] bg-[#080808] px-3 py-2 text-left text-[#D4D4D4] hover:border-[#EFEFEF] hover:text-[#EFEFEF] transition-colors cursor-pointer"
              >
                {TXS[id].label}
              </button>
            ))}
          </div>
          <p className="text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">{last}</p>
        </div>
      </div>
    </div>
  );
}
