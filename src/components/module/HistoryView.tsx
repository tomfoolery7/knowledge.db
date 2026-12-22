import { useState } from 'react';
import type { HistoricalEvent, SchoolOfThought } from '../../data/types';
import { MathText } from '../MathText';

interface HistoryViewProps {
  timeline: HistoricalEvent[];
  schools: SchoolOfThought[];
}

type Tab = 'timeline' | 'schools';

export function HistoryView({ timeline, schools }: HistoryViewProps) {
  const initialTab: Tab = timeline.length > 0 ? 'timeline' : 'schools';
  const [tab, setTab] = useState<Tab>(initialTab);

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-16 space-y-10">
      <div className="pb-8 border-b border-[#1E1E1E]">
        <h1 className="font-sans tracking-tight text-3xl sm:text-4xl text-[#EFEFEF] font-medium">
          History
        </h1>
      </div>

      {/* Mode Switch */}
      <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1 rounded-lg">
        {timeline.length > 0 && (
          <button
            type="button"
            onClick={() => setTab('timeline')}
            className={`px-4 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'timeline' ? 'bg-[#EFEFEF] text-[#080808] rounded-md' : 'text-[#858585] hover:text-[#EFEFEF] rounded-md'
            }`}
          >
            Timeline ({timeline.length})
          </button>
        )}
        {schools.length > 0 && (
          <button
            type="button"
            onClick={() => setTab('schools')}
            className={`px-4 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'schools' ? 'bg-[#EFEFEF] text-[#080808] rounded-md' : 'text-[#858585] hover:text-[#EFEFEF] rounded-md'
            }`}
          >
            Schools ({schools.length})
          </button>
        )}
      </div>

      {tab === 'timeline' ? (
        <div className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E]">
          {timeline.map((ev) => (
            <div
              key={`${ev.year}-${ev.title}`}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-baseline"
            >
              <div className="lg:col-span-2">
                <span className="font-sans tabular-nums text-2xl sm:text-3xl text-[#EFEFEF]">
                  {ev.year}
                </span>
                <p className="text-xs font-sans text-[#7A7A7A] mt-1">{ev.school}</p>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <h2 className="font-sans tracking-tight text-2xl text-[#EFEFEF] font-medium">{ev.title}</h2>
                <p className="text-xs text-[#858585]">{ev.figure}</p>
                <p className="text-sm text-[#B5B5B5] leading-relaxed pt-1">
                  <MathText text={ev.significance} />
                </p>
              </div>

              <div className="lg:col-span-4 lg:pl-6 lg:border-l border-[#1C1C1C] space-y-1">
                <p className="text-xs font-sans text-[#7A7A7A]">Shift</p>
                <p className="text-sm text-[#CFCFCF] leading-relaxed">
                  <MathText text={ev.paradigmShift} />
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#1E1E1E]">
          {schools.map((school) => (
            <div
              key={school.id}
              className="p-7 sm:p-8 border-r border-b border-[#1E1E1E] bg-[#0B0B0B] flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-sans tracking-tight text-2xl text-[#EFEFEF] font-medium">{school.name}</h2>
                  <span className="font-sans tabular-nums text-xs text-[#858585] whitespace-nowrap shrink-0">
                    {school.era}
                  </span>
                </div>
                <p className="text-sm text-[#C8C8C8] leading-relaxed">
                  <MathText text={school.corePremise} />
                </p>
              </div>

              <dl className="space-y-2.5 pt-4 border-t border-[#1C1C1C] text-xs leading-relaxed">
                <div className="flex gap-3">
                  <dt className="text-[#7A7A7A] w-16 shrink-0 font-sans">Method</dt>
                  <dd className="text-[#A5A5A5]"><MathText text={school.method} /></dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-[#7A7A7A] w-16 shrink-0 font-sans">Figures</dt>
                  <dd className="text-[#EFEFEF]">{school.keyFigures}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-[#7A7A7A] w-16 shrink-0 font-sans">Legacy</dt>
                  <dd className="text-[#A5A5A5]"><MathText text={school.legacy} /></dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
