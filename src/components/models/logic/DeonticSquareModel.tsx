import { useState } from 'react';
import { MathText } from '../../MathText';

const MODES = [
  {
    id: 'deontic',
    label: 'Deontic (KD)',
    a: { sym: 'Op', name: 'Obligatory' },
    e: { sym: 'O\\neg p', name: 'Forbidden (Fp)' },
    i: { sym: 'Pp', name: 'Permitted' },
    o: { sym: 'P\\neg p', name: 'Omissible' },
    note: 'Seriality Axiom D enforces Op → Pp (no simultaneous obligation and prohibition). Reflexive Axiom T (Op → p) is dropped because norms can be violated.',
  },
  {
    id: 'alethic',
    label: 'Alethic (Modal)',
    a: { sym: '\\square p', name: 'Necessary' },
    e: { sym: '\\square \\neg p', name: 'Impossible' },
    i: { sym: '\\diamond p', name: 'Possible' },
    o: { sym: '\\diamond \\neg p', name: 'Not Necessary' },
    note: 'Under reflexive T frames, □p → p holds unconditionally: necessity entails actual truth.',
  },
  {
    id: 'epistemic',
    label: 'Epistemic (S5)',
    a: { sym: 'Kp', name: 'Known True' },
    e: { sym: 'K\\neg p', name: 'Known False' },
    i: { sym: 'Mp', name: 'Compatible' },
    o: { sym: 'M\\neg p', name: 'Uncertain' },
    note: 'Knowledge implies truth (Kp → p); uncertain facts sit in the contingency overlap (Mp ∧ M¬p).',
  },
  {
    id: 'quant',
    label: 'Quantifiers',
    a: { sym: '\\forall x\\, P(x)', name: 'All P' },
    e: { sym: '\\forall x\\, \\neg P(x)', name: 'No P' },
    i: { sym: '\\exists x\\, P(x)', name: 'Some P' },
    o: { sym: '\\exists x\\, \\neg P(x)', name: 'Some not P' },
    note: 'Modern FOL preserves only the contradiction diagonals unless non-empty domain (existential import) is assumed.',
  },
] as const;

export function DeonticSquareModel() {
  const [modeId, setModeId] = useState<(typeof MODES)[number]['id']>('deontic');
  const [focus, setFocus] = useState<'a' | 'e' | 'i' | 'o'>('a');

  const mode = MODES.find((m) => m.id === modeId) ?? MODES[0];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Modal Duality · Ch. 22</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Square of Opposition & Deontic Logic
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeId(m.id)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                m.id === modeId
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative border border-[#1E1E1E] bg-[#080808] p-6">
        <svg viewBox="0 0 500 220" className="w-full h-auto" role="img" aria-label="Square of opposition diagram">
          {/* Square edges */}
          <line x1="115" y1="50" x2="385" y2="50" stroke="#444444" strokeWidth="1.2" />
          <line x1="115" y1="170" x2="385" y2="170" stroke="#444444" strokeWidth="1.2" />
          <line x1="115" y1="50" x2="115" y2="170" stroke="#666666" strokeWidth="1.2" />
          <line x1="385" y1="50" x2="385" y2="170" stroke="#666666" strokeWidth="1.2" />
          {/* Contradiction diagonals */}
          <line x1="115" y1="50" x2="385" y2="170" stroke="#EFEFEF" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="385" y1="50" x2="115" y2="170" stroke="#EFEFEF" strokeWidth="1" strokeDasharray="4 4" />

          <text x="250" y="39" textAnchor="middle" fontSize="10" fill="#858585">Contraries (cannot both be T)</text>
          <text x="250" y="188" textAnchor="middle" fontSize="10" fill="#858585">Subcontraries (cannot both be F)</text>
          <text x="98" y="114" textAnchor="end" fontSize="9" fill="#858585">entails ↓</text>
          <text x="402" y="114" textAnchor="start" fontSize="9" fill="#858585">↓ entails</text>
          <text x="250" y="102" textAnchor="middle" fontSize="9" fill="#CFCFCF">Contradictories</text>

          {(
            [
              { key: 'a', x: 115, y: 50, item: mode.a },
              { key: 'e', x: 385, y: 50, item: mode.e },
              { key: 'i', x: 115, y: 170, item: mode.i },
              { key: 'o', x: 385, y: 170, item: mode.o },
            ] as const
          ).map((node) => {
            const active = focus === node.key;
            return (
              <g key={node.key} onClick={() => setFocus(node.key)} className="cursor-pointer">
                <rect
                  x={node.x - 52}
                  y={node.y - 20}
                  width="104"
                  height="40"
                  fill={active ? '#EFEFEF' : '#121212'}
                  stroke={active ? '#EFEFEF' : '#383838'}
                  strokeWidth="1.2"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fill={active ? '#080808' : '#EFEFEF'}
                  fontWeight={active ? 600 : 400}
                >
                  {node.item.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1E1E1E] pt-3 text-xs">
        <span className="text-[#EFEFEF]">
          Corner <strong>{focus.toUpperCase()}</strong>:{' '}
          <MathText text={`$${mode[focus].sym}$`} /> ({mode[focus].name})
        </span>
        <span className="text-[#858585] max-w-xl">{mode.note}</span>
      </div>
    </div>
  );
}
