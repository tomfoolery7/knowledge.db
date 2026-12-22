import { useState } from 'react';

export function WeakTiesModel() {
  const [bridgeConnected, setBridgeConnected] = useState(true);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Network Topology · Ch. 08</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Strength of Weak Ties
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setBridgeConnected((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${bridgeConnected ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#080808] text-[#EFEFEF] border-[#333333]'}`}
        >
          Bridge Weak Tie: {bridgeConnected ? 'ACTIVE' : 'BROKEN'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 420 180" className="w-full h-auto" role="img" aria-label="Two dense social clusters connected by a single weak tie bridge">
            {/* Cluster A */}
            <line x1="70" y1="60" x2="120" y2="90" stroke="#7A7A7A" strokeWidth="2" />
            <line x1="70" y1="120" x2="120" y2="90" stroke="#7A7A7A" strokeWidth="2" />
            <line x1="70" y1="60" x2="70" y2="120" stroke="#7A7A7A" strokeWidth="2" />
            {/* Cluster B */}
            <line x1="350" y1="60" x2="300" y2="90" stroke="#7A7A7A" strokeWidth="2" />
            <line x1="350" y1="120" x2="300" y2="90" stroke="#7A7A7A" strokeWidth="2" />
            <line x1="350" y1="60" x2="350" y2="120" stroke="#7A7A7A" strokeWidth="2" />
            {/* Weak tie bridge */}
            {bridgeConnected && (
              <line x1="120" y1="90" x2="300" y2="90" stroke="#EFEFEF" strokeWidth="2.2" strokeDasharray="5 4" />
            )}
            <circle cx="70" cy="60" r="9" fill="#2A2A2A" stroke="#8A8A8A" />
            <circle cx="70" cy="120" r="9" fill="#2A2A2A" stroke="#8A8A8A" />
            <circle cx="120" cy="90" r="10" fill="#EFEFEF" />
            <circle cx="300" cy="90" r="10" fill="#EFEFEF" />
            <circle cx="350" cy="60" r="9" fill="#2A2A2A" stroke="#8A8A8A" />
            <circle cx="350" cy="120" r="9" fill="#2A2A2A" stroke="#8A8A8A" />
            <text x="210" y="78" textAnchor="middle" fontSize="9" fill="#B8B8B8">{bridgeConnected ? 'Weak Tie Bridge (Novel Info)' : 'Structural Hole (Disconnected)'}</text>
          </svg>
        </div>
        <div className="lg:col-span-5 text-xs text-[#9A9A9A] leading-relaxed space-y-2">
          <div className="text-[#EFEFEF] font-medium">Reachable Unique Leads: {bridgeConnected ? '6 of 6 (Full Graph)' : '3 of 6 (Siloed Cluster)'}</div>
          <p>Removing a single weak tie cuts Cluster A off completely from fresh ideas, job leads, and perspectives inside Cluster B.</p>
        </div>
      </div>
    </div>
  );
}
