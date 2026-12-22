import type { RegisteredModel } from '../../data/types';

interface ModelsViewProps {
  models: RegisteredModel[];
  activeModelId: string;
  onSelectModel: (modelId: string) => void;
}

export function ModelsView({ models, activeModelId, onSelectModel }: ModelsViewProps) {
  if (models.length === 0) return null;
  const activeModel = models.find((m) => m.id === activeModelId) ?? models[0];

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-16 space-y-10">
      <div className="pb-8 border-b border-[#1E1E1E] flex items-baseline justify-between gap-4">
        <h1 className="font-sans tracking-tight text-3xl sm:text-4xl text-[#EFEFEF] font-medium">
          Models
        </h1>
        <span className="text-xs font-sans tabular-nums text-[#858585]">
          {models.length}
        </span>
      </div>

      {/* Model tab strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1 bg-[#111111] border border-[#222222] p-1 rounded-lg">
        {models.map((tab) => {
          const isActive = tab.id === activeModel.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectModel(tab.id)}
              className={`px-3 py-2.5 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#EFEFEF] text-[#080808] rounded-md'
                  : 'text-[#858585] hover:text-[#EFEFEF] hover:bg-[#171717]'
              }`}
            >
              <div className="text-xs font-medium whitespace-nowrap truncate">{tab.label}</div>
              <div className={`text-[11px] font-sans tabular-nums mt-0.5 ${isActive ? 'text-[#444444]' : 'text-[#7A7A7A]'}`}>
                {tab.chapterRef}
              </div>
            </button>
          );
        })}
      </div>

      <div>{activeModel.render()}</div>
    </div>
  );
}
