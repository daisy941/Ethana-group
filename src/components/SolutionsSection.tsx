import { ArrowRight } from 'lucide-react';
import { HelpOption, SOLUTIONS } from '../data/corporateData';

interface SolutionsSectionProps {
  onSelectSolution: (helpOption: HelpOption) => void;
}

export function SolutionsSection({ onSelectSolution }: SolutionsSectionProps) {
  return (
    <section
      id="solutions"
      className="py-20 lg:py-28 border-t border-slate-200 bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-slate-500 mb-3">
            Our Solutions
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1E36] [text-wrap:balance]">
            Specialized client growth pods tailored to modern enterprise expectations.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.id}
              className="flex flex-col justify-between p-8 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-slate-300 transition-colors duration-150"
            >
              <div>
                <div className="font-mono text-sm font-medium text-slate-400 tabular-nums mb-4">
                  {solution.index}
                </div>

                <h3 className="font-display text-xl font-semibold tracking-tight text-[#0B1E36]">
                  {solution.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {solution.summary}
                </p>

                <ul className="mt-7 pt-6 border-t border-slate-200 space-y-3">
                  {solution.outcomes.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-700 flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-3 h-px bg-slate-400 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectSolution(solution.helpOption)}
                  className="inline-flex items-center gap-2 py-2 min-h-[40px] text-sm font-semibold text-[#0B1E36] hover:text-slate-700 underline underline-offset-4 decoration-slate-300 hover:decoration-[#0B1E36] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36] rounded-sm"
                >
                  <span>Discuss {solution.helpOption}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
