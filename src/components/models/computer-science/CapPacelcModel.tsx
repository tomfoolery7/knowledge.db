import { useMemo, useState } from 'react';

type PartitionChoice = 'C' | 'A';
type ElseChoice = 'L' | 'C';

interface SystemExample {
  name: string;
  pacelc: string;
  note: string;
}

const EXAMPLES: Record<string, SystemExample> = {
  'C-C': {
    name: 'Spanner / CockroachDB / etcd',
    pacelc: 'PC/EC',
    note: 'Consensus (Paxos/Raft) blocks writes on partitioned minorities and pays replication latency on every write.',
  },
  'C-L': {
    name: 'PNUTS / Tunable R+W',
    pacelc: 'PC/EL',
    note: 'Refuses stale partitioned writes yet serves low-latency reads or async updates during normal operation.',
  },
  'A-L': {
    name: 'Dynamo / Cassandra (ONE)',
    pacelc: 'PA/EL',
    note: 'Favors availability during partitions and lowest latency normally, resolving conflicts later via last-write-wins or CRDTs.',
  },
  'A-C': {
    name: 'MongoDB (historical) / Tunable',
    pacelc: 'PA/EC',
    note: 'Rare combination: accepts potential divergence during partitions (PA) while still paying replica synchronization latency when healthy (EC).',
  },
};

export function CapPacelcModel() {
  const [partitioned, setPartitioned] = useState(true);
  const [pChoice, setPChoice] = useState<PartitionChoice>('C');
  const [eChoice, setEChoice] = useState<ElseChoice>('C');
  const [nNodes, setNNodes] = useState(5);
  const [writeQ, setWriteQ] = useState(3);
  const [readQ, setReadQ] = useState(3);

  const clampedW = Math.min(writeQ, nNodes);
  const clampedR = Math.min(readQ, nNodes);
  const strongQuorum = clampedW + clampedR > nNodes;
  const faultTol = nNodes - Math.max(clampedW, clampedR);
  const example = EXAMPLES[`${pChoice}-${eChoice}`];

  const nodes = useMemo(() => {
    const cx = 280;
    const cy = 112;
    const r = 68;
    return Array.from({ length: nNodes }, (_, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / nNodes;
      const inWrite = i < clampedW;
      const inRead = i >= nNodes - clampedR;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      const side = x < cx - 2 ? 'left' : 'right';
      return { i, x, y, inWrite, inRead, overlap: inWrite && inRead, side };
    });
  }, [nNodes, clampedW, clampedR]);

  const activeMode = partitioned
    ? pChoice === 'C'
      ? 'Consistency (CP) — Reject minority writes'
      : 'Availability (AP) — Serve possibly stale state'
    : eChoice === 'C'
      ? 'Consistency (EC) — Synchronize replicas'
      : 'Latency (EL) — Return fast local state';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">CAP, PACELC & Quorum Overlap</h3>
            <span className="font-sans tabular-nums text-xs text-[#9A9A9A]">
              {example.pacelc} · W + R = {clampedW + clampedR} {strongQuorum ? '>' : '≤'} N ({nNodes})
            </span>
          </div>

          <svg
            viewBox="0 0 560 228"
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Distributed replica ring illustrating write quorum, read quorum overlap, and optional network partition line"
          >
            {/* Ring guide */}
            <circle cx="280" cy="112" r="68" fill="none" stroke="#222222" strokeWidth="1" strokeDasharray="3 4" />

            {/* Links between nodes */}
            {nodes.map((a, idx) =>
              nodes.slice(idx + 1).map((b) => {
                const severed = partitioned && a.side !== b.side;
                return (
                  <line
                    key={`${a.i}-${b.i}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={severed ? '#242424' : '#333333'}
                    strokeWidth="1"
                    strokeDasharray={severed ? '2 4' : undefined}
                  />
                );
              }),
            )}

            {/* Partition wall */}
            {partitioned && (
              <g>
                <line x1="280" y1="20" x2="280" y2="202" stroke="#EFEFEF" strokeWidth="1.4" strokeDasharray="6 4" />
                <rect x="232" y="8" width="96" height="18" fill="#0D0D0D" />
                <text x="280" y="20" textAnchor="middle" fill="#EFEFEF" fontSize="9" fontFamily="DM Sans, sans-serif">
                  Network Partition
                </text>
              </g>
            )}

            {/* Replica nodes */}
            {nodes.map((n) => (
              <g key={n.i}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="17"
                  fill={n.overlap ? '#EFEFEF' : n.inWrite ? '#2A2A2A' : '#121212'}
                  stroke={n.inRead ? '#EFEFEF' : n.inWrite ? '#B5B5B5' : '#444444'}
                  strokeWidth={n.overlap ? 2 : n.inRead ? 1.8 : 1.1}
                />
                <text
                  x={n.x}
                  y={n.y - 2}
                  textAnchor="middle"
                  fill={n.overlap ? '#080808' : '#EFEFEF'}
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="DM Sans, sans-serif"
                >
                  N{n.i + 1}
                </text>
                <text
                  x={n.x}
                  y={n.y + 8}
                  textAnchor="middle"
                  fill={n.overlap ? '#222222' : '#9A9A9A'}
                  fontSize="7.5"
                  fontFamily="DM Sans, sans-serif"
                >
                  {n.overlap ? 'W∩R' : n.inWrite ? 'W' : n.inRead ? 'R' : '—'}
                </text>
              </g>
            ))}

            {/* Bottom status bar inside SVG */}
            <text x="280" y="218" textAnchor="middle" fill="#B5B5B5" fontSize="10" fontFamily="DM Sans, sans-serif">
              {activeMode}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Read–Write Overlap</div>
            <div className="text-sm font-medium text-[#EFEFEF] mt-0.5">
              {strongQuorum ? 'Guaranteed (W+R > N)' : 'Not Guaranteed'}
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Tolerated Failures</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">
              {faultTol} {faultTol === 1 ? 'node' : 'nodes'}
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Archetype</div>
            <div className="text-sm font-medium text-[#EFEFEF] mt-0.5">{example.name}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs text-[#858585] mb-2">Trade-Off Controls</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            CAP applies only during a partition. PACELC adds the everyday choice when healthy: lower latency or stronger consistency.
          </p>
        </div>

        <div className="space-y-5 pt-5 border-t border-[#222222]">
          <div>
            <span className="text-xs text-[#EFEFEF] block mb-2.5">Network State</span>
            <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
              <button
                type="button"
                onClick={() => setPartitioned(true)}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  partitioned ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                Partition (P)
              </button>
              <button
                type="button"
                onClick={() => setPartitioned(false)}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  !partitioned ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                Healthy (E)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-xs text-[#EFEFEF] block mb-2">If Partition (P)</span>
              <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
                {(['C', 'A'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setPChoice(ch)}
                    className={`py-1.5 text-xs transition-colors cursor-pointer ${
                      pChoice === ch ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs text-[#EFEFEF] block mb-2">Else (E)</span>
              <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
                {(['C', 'L'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setEChoice(ch)}
                    className={`py-1.5 text-xs transition-colors cursor-pointer ${
                      eChoice === ch ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2.5">
              <label htmlFor="cap-n" className="text-[#EFEFEF]">Replicas (N)</label>
              <span className="tabular-nums text-[#B5B5B5]">{nNodes}</span>
            </div>
            <input
              id="cap-n"
              type="range"
              min={3}
              max={7}
              value={nNodes}
              onChange={(e) => setNNodes(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2.5">
              <label htmlFor="cap-w" className="text-[#EFEFEF]">Write Quorum (W)</label>
              <span className="tabular-nums text-[#B5B5B5]">{clampedW}</span>
            </div>
            <input
              id="cap-w"
              type="range"
              min={1}
              max={nNodes}
              value={clampedW}
              onChange={(e) => setWriteQ(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2.5">
              <label htmlFor="cap-r" className="text-[#EFEFEF]">Read Quorum (R)</label>
              <span className="tabular-nums text-[#B5B5B5]">{clampedR}</span>
            </div>
            <input
              id="cap-r"
              type="range"
              min={1}
              max={nNodes}
              value={clampedR}
              onChange={(e) => setReadQ(Number(e.target.value))}
              className="mono-slider"
            />
          </div>
        </div>

        <div className="pt-5 border-t border-[#222222] text-xs text-[#9A9A9A] leading-relaxed">
          {example.note}
        </div>
      </div>
    </div>
  );
}
