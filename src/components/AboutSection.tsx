import { WHY_ETHANA_PILLARS } from '../data/corporateData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0B1E36] text-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-slate-300 mb-3">
              Why Ethana Group
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Built around human capability, operational clarity, and measurable client growth.
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end">
            <p className="text-base text-slate-300 leading-relaxed">
              Operating as Nextdial Careers, Ethana Group partners with leadership teams who expect their external representatives to sound, think, and deliver like an extension of their own company.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/15">
          {WHY_ETHANA_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-3">
              <div className="font-mono text-sm text-slate-400 tabular-nums">
                {pillar.index}
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
