import { useState } from 'react';

type Family = 'dharmic' | 'east-asian' | 'abrahamic' | 'indigenous';

const DATA: Record<Family, { title: string; ultimate: string; time: string; core: string; traditions: string }> = {
  dharmic: {
    title: 'Dharmic Traditions',
    ultimate: 'Brahman / liberation from ignorance / non-harm',
    time: 'Vast cyclic ages (yugas / samsara)',
    core: 'Dharma, karma, ahimsa, contemplative insight',
    traditions: 'Hinduism, Jainism, Buddhism, Sikhism',
  },
  'east-asian': {
    title: 'East Asian Harmony',
    ultimate: 'Dao, relational order, awakened presence, kami',
    time: 'Seasonal cyclical balance & ancestral lineage',
    core: 'Wu wei, ren (care), reverence, layered belonging',
    traditions: 'Daoism, Confucianism, Shinto, Chan/Zen',
  },
  abrahamic: {
    title: 'Abrahamic Monotheism',
    ultimate: 'One transcendent, personal, ethical Creator',
    time: 'Linear historical unfolding toward justice',
    core: 'Covenant, prophecy, scripture, mercy & charity',
    traditions: 'Judaism, Christianity, Islam',
  },
  indigenous: {
    title: 'Indigenous & Ancestral',
    ultimate: 'Immanent sacred web linking land, kin & forebears',
    time: 'Living ancestral time embedded in landscape',
    core: 'Reciprocity, oral ceremony, ecological kinship',
    traditions: 'Dreaming, Yoruba Orisha, Andean & Lakota paths',
  },
};

export function TraditionMatrixModel() {
  const [fam, setFam] = useState<Family>('dharmic');
  const d = DATA[fam];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Global Taxonomy · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Comparative Tradition Matrix
          </h2>
        </div>
        <div className="flex flex-wrap border border-[#262626] divide-x divide-[#262626] text-xs">
          {([['dharmic', 'Dharmic'], ['east-asian', 'East Asian'], ['abrahamic', 'Abrahamic'], ['indigenous', 'Indigenous']] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFam(id)}
              className={`px-3 py-1.5 cursor-pointer ${fam === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'}`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="border border-[#1E1E1E] bg-[#080808] p-4"><div className="text-[#7A7A7A]">Ultimate Horizon</div><div className="text-[#EFEFEF] mt-1">{d.ultimate}</div></div>
        <div className="border border-[#1E1E1E] bg-[#080808] p-4"><div className="text-[#7A7A7A]">View of Time</div><div className="text-[#EFEFEF] mt-1">{d.time}</div></div>
        <div className="border border-[#1E1E1E] bg-[#080808] p-4"><div className="text-[#7A7A7A]">Core Ethical Axis</div><div className="text-[#EFEFEF] mt-1">{d.core}</div></div>
        <div className="border border-[#1E1E1E] bg-[#080808] p-4"><div className="text-[#7A7A7A]">Representative Paths</div><div className="text-[#EFEFEF] mt-1">{d.traditions}</div></div>
      </div>
    </div>
  );
}
