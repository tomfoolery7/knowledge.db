import { useMemo, useState } from 'react';

type Variant = 'reno' | 'tahoe';
type LossKind = 'triple-dup' | 'timeout';

interface Point {
  rtt: number;
  cwnd: number;
  ssthresh: number;
  phase: 'Slow Start' | 'Avoidance' | 'Loss';
}

function simulateTcp(
  variant: Variant,
  lossKind: LossKind,
  initSsthresh: number,
  lossRound: number,
): Point[] {
  const rounds = 30;
  const pts: Point[] = [];
  let cwnd = 1;
  let ssthresh = initSsthresh;

  for (let rtt = 0; rtt <= rounds; rtt++) {
    const isLoss = rtt === lossRound;
    const phase: Point['phase'] = isLoss
      ? 'Loss'
      : cwnd < ssthresh
        ? 'Slow Start'
        : 'Avoidance';
    pts.push({ rtt, cwnd, ssthresh, phase });

    if (isLoss) {
      ssthresh = Math.max(2, Math.floor(cwnd / 2));
      if (variant === 'tahoe' || lossKind === 'timeout') {
        cwnd = 1;
      } else {
        // TCP Reno fast recovery on triple duplicate ACK
        cwnd = ssthresh;
      }
    } else if (cwnd < ssthresh) {
      cwnd = Math.min(cwnd * 2, ssthresh);
    } else {
      cwnd += 1;
    }
  }
  return pts;
}

export function TcpWindowModel() {
  const [variant, setVariant] = useState<Variant>('reno');
  const [lossKind, setLossKind] = useState<LossKind>('triple-dup');
  const [initSsthresh, setInitSsthresh] = useState(16);
  const [lossRound, setLossRound] = useState(12);

  const sim = useMemo(() => {
    const active = simulateTcp(variant, lossKind, initSsthresh, lossRound);
    const compare = simulateTcp(variant === 'reno' ? 'tahoe' : 'reno', lossKind, initSsthresh, lossRound);

    const w = 560;
    const h = 260;
    const padL = 48;
    const padR = 24;
    const padT = 20;
    const padB = 36;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const maxY = Math.max(24, ...active.map((p) => p.cwnd), ...compare.map((p) => p.cwnd)) + 4;
    const maxRtt = 30;
    const mapX = (rtt: number) => padL + (rtt / maxRtt) * cw;
    const mapY = (v: number) => padT + (1 - v / maxY) * ch;

    const toPath = (pts: Point[]) =>
      pts.map((p) => `${mapX(p.rtt).toFixed(1)},${mapY(p.cwnd).toFixed(1)}`).join(' ');

    // Clean step path for ssthresh
    const threshD = active
      .map((p, i) => {
        const x = mapX(p.rtt).toFixed(1);
        const y = mapY(p.ssthresh).toFixed(1);
        if (i === 0) return `M ${x} ${y}`;
        const prevY = mapY(active[i - 1].ssthresh).toFixed(1);
        return `L ${x} ${prevY} L ${x} ${y}`;
      })
      .join(' ');

    const peakCwnd = Math.max(...active.map((p) => p.cwnd));
    const avgCwnd = active.reduce((acc, p) => acc + p.cwnd, 0) / active.length;
    const compAvg = compare.reduce((acc, p) => acc + p.cwnd, 0) / compare.length;
    const lossPt = active.find((p) => p.rtt === lossRound) ?? active[0];
    const postLossSsthresh = Math.max(2, Math.floor(lossPt.cwnd / 2));

    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => ({
      label: Math.round(f * maxY).toString(),
      y: padT + (1 - f) * ch,
    }));

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      cw,
      ch,
      active,
      activeLine: toPath(active),
      compareLine: toPath(compare),
      threshD,
      lossX: mapX(lossPt.rtt),
      lossY: mapY(lossPt.cwnd),
      lossCwnd: lossPt.cwnd,
      postLossSsthresh,
      peakCwnd,
      avgCwnd,
      compAvg,
      yTicks,
      mapX,
      mapY,
    };
  }, [variant, lossKind, initSsthresh, lossRound]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">TCP AIMD Congestion Window</h3>
            <span className="font-sans tabular-nums text-xs text-[#9A9A9A]">
              {variant === 'reno' ? 'TCP Reno' : 'TCP Tahoe'} · Loss at RTT {lossRound} (
              {lossKind === 'triple-dup' ? '3 Dup ACKs' : 'RTO Timeout'})
            </span>
          </div>

          <svg
            viewBox={`0 0 ${sim.w} ${sim.h}`}
            className="w-full h-auto mt-6"
            role="img"
            aria-label="TCP congestion window size over round-trip times comparing Slow Start, Congestion Avoidance, and recovery after packet loss"
          >
            {sim.yTicks.map((t, i) => (
              <g key={i}>
                <line x1={sim.padL} x2={sim.w - sim.padR} y1={t.y} y2={t.y} stroke="#1D1D1D" strokeWidth="1" />
                <text x={sim.padL - 8} y={t.y + 3} textAnchor="end" fill="#858585" fontSize="9.5" fontFamily="DM Sans, sans-serif">
                  {t.label}
                </text>
              </g>
            ))}

            <line x1={sim.padL} x2={sim.padL} y1={sim.padT} y2={sim.h - sim.padB} stroke="#333333" strokeWidth="1" />
            <line x1={sim.padL} x2={sim.w - sim.padR} y1={sim.h - sim.padB} y2={sim.h - sim.padB} stroke="#333333" strokeWidth="1" />

            {/* Loss round vertical marker */}
            <line
              x1={sim.lossX}
              x2={sim.lossX}
              y1={sim.padT}
              y2={sim.h - sim.padB}
              stroke="#444444"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* ssthresh step line */}
            <path d={sim.threshD} fill="none" stroke="#7A7A7A" strokeWidth="1.2" strokeDasharray="4 4" />

            {/* Comparison variant */}
            <polyline
              points={sim.compareLine}
              fill="none"
              stroke="#858585"
              strokeWidth="1.2"
              strokeOpacity="0.45"
              strokeDasharray="2 3"
            />

            {/* Active variant */}
            <polyline points={sim.activeLine} fill="none" stroke="#EFEFEF" strokeWidth="2" />

            {/* Packet loss dot */}
            <circle cx={sim.lossX} cy={sim.lossY} r="4.5" fill="#080808" stroke="#EFEFEF" strokeWidth="1.8" />
            <text
              x={sim.lossX + (lossRound > 20 ? -8 : 8)}
              y={Math.max(sim.padT + 10, sim.lossY - 8)}
              textAnchor={lossRound > 20 ? 'end' : 'start'}
              fill="#B5B5B5"
              fontSize="9.5"
              fontFamily="DM Sans, sans-serif"
            >
              Loss ({sim.lossCwnd} MSS)
            </text>

            {/* Legend */}
            <g fontSize="9.5" fontFamily="DM Sans, sans-serif">
              <line x1={sim.padL + 8} x2={sim.padL + 26} y1={sim.padT + 4} y2={sim.padT + 4} stroke="#EFEFEF" strokeWidth="2" />
              <text x={sim.padL + 31} y={sim.padT + 7} fill="#B5B5B5">
                {variant === 'reno' ? 'Reno' : 'Tahoe'} cwnd
              </text>
              <line
                x1={sim.padL + 98}
                x2={sim.padL + 116}
                y1={sim.padT + 4}
                y2={sim.padT + 4}
                stroke="#858585"
                strokeWidth="1.2"
                strokeDasharray="2 3"
              />
              <text x={sim.padL + 121} y={sim.padT + 7} fill="#858585">
                {variant === 'reno' ? 'Tahoe' : 'Reno'} ref
              </text>
              <line
                x1={sim.padL + 188}
                x2={sim.padL + 206}
                y1={sim.padT + 4}
                y2={sim.padT + 4}
                stroke="#7A7A7A"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <text x={sim.padL + 211} y={sim.padT + 7} fill="#858585">
                ssthresh
              </text>
            </g>

            <text x={sim.padL} y={sim.h - 12} fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              RTT 0
            </text>
            <text x={sim.padL + sim.cw / 2} y={sim.h - 12} textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Round-Trip Time (RTT)
            </text>
            <text x={sim.w - sim.padR} y={sim.h - 12} textAnchor="end" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              RTT 30
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Avg cwnd</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{sim.avgCwnd.toFixed(1)} MSS</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">{variant === 'reno' ? 'Tahoe' : 'Reno'} Avg</div>
            <div className="text-sm font-medium text-[#B5B5B5] tabular-nums mt-0.5">{sim.compAvg.toFixed(1)} MSS</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">Peak Window</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{sim.peakCwnd} MSS</div>
          </div>
          <div className="bg-[#0D0D0D] p-3.5">
            <div className="text-[11px] text-[#858585]">New ssthresh</div>
            <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{sim.postLossSsthresh} MSS</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs text-[#858585] mb-2">Congestion Controls</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Slow Start doubles cwnd per RTT until reaching ssthresh, then switches to linear Additive Increase. Loss halves ssthresh.
          </p>
        </div>

        <div className="space-y-5 pt-5 border-t border-[#222222]">
          <div>
            <span className="text-xs text-[#EFEFEF] block mb-2.5">Protocol Variant</span>
            <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
              <button
                type="button"
                onClick={() => setVariant('reno')}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  variant === 'reno' ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                TCP Reno
              </button>
              <button
                type="button"
                onClick={() => setVariant('tahoe')}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  variant === 'tahoe' ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                TCP Tahoe
              </button>
            </div>
          </div>

          <div>
            <span className="text-xs text-[#EFEFEF] block mb-2.5">Loss Signal</span>
            <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
              <button
                type="button"
                onClick={() => setLossKind('triple-dup')}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  lossKind === 'triple-dup' ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                3 Dup ACKs
              </button>
              <button
                type="button"
                onClick={() => setLossKind('timeout')}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  lossKind === 'timeout' ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                RTO Timeout
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="tcp-loss" className="text-[#EFEFEF]">Packet Loss Round</label>
              <span className="tabular-nums text-[#B5B5B5]">RTT {lossRound}</span>
            </div>
            <input
              id="tcp-loss"
              type="range"
              min={4}
              max={24}
              value={lossRound}
              onChange={(e) => setLossRound(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="tcp-ssthresh" className="text-[#EFEFEF]">Initial ssthresh</label>
              <span className="tabular-nums text-[#B5B5B5]">{initSsthresh} MSS</span>
            </div>
            <input
              id="tcp-ssthresh"
              type="range"
              min={6}
              max={28}
              value={initSsthresh}
              onChange={(e) => setInitSsthresh(Number(e.target.value))}
              className="mono-slider"
            />
          </div>
        </div>

        <div className="pt-5 border-t border-[#222222] text-xs text-[#9A9A9A] leading-relaxed">
          {lossKind === 'timeout'
            ? 'On a severe timeout, both Reno and Tahoe drop cwnd back to 1 MSS and re-enter Slow Start.'
            : variant === 'reno'
              ? 'Reno treats triple duplicate ACKs as mild congestion and halves cwnd via Fast Recovery instead of resetting to 1.'
              : 'Tahoe resets cwnd to 1 MSS on every loss event, sacrificing short-term throughput after isolated drops.'}
        </div>
      </div>
    </div>
  );
}
