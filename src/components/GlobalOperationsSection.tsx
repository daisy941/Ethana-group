import { useState } from 'react';
import { GLOBAL_OPERATIONS } from '../data/corporateData';

export function GlobalOperationsSection() {
  const [selectedId, setSelectedId] = useState<string>(GLOBAL_OPERATIONS[0].id);

  const activeRegion =
    GLOBAL_OPERATIONS.find((item) => item.id === selectedId) ??
    GLOBAL_OPERATIONS[0];

  return (
    <section
      id="operations"
      className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-slate-500 mb-3">
              Global Operations
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1E36] [text-wrap:balance]">
              Seamless regional alignment across your priority customer markets.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select regional operations coverage"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {GLOBAL_OPERATIONS.map((region) => {
              const isSelected = region.id === activeRegion.id;
              return (
                <button
                  key={region.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(region.id)}
                  className={`px-4 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36] ${
                    isSelected
                      ? 'bg-[#0B1E36] text-white'
                      : 'text-slate-600 hover:text-[#0B1E36]'
                  }`}
                >
                  {region.region}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 lg:p-10 rounded-xl bg-white border border-slate-200">
          <div className="lg:col-span-6">
            <div className="text-xs text-slate-500">
              {activeRegion.coverage}
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              {activeRegion.alignment}
            </div>
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#0B1E36]">
              {activeRegion.region}
            </h3>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {activeRegion.summary}
            </p>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-8 flex flex-col justify-center">
            <div className="text-sm font-semibold text-[#0B1E36] mb-4">
              Operational Governance
            </div>
            <ul className="space-y-3">
              {activeRegion.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-700 flex items-start gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 w-3 h-px bg-[#0B1E36]/40 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
