import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="pt-14 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-white to-[#F8FAFC]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-slate-500 mb-5">
              Ethana Group · d/b/a Nextdial Careers
            </p>

            <h1
              className="font-display font-bold tracking-tight text-[#0B1E36] leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
            >
              Reshaping Customer Experiences &amp; Enterprise Growth
            </h1>

            <p className="mt-6 text-base lg:text-lg text-slate-600 leading-[1.65] max-w-xl">
              Connecting global brands with exceptional outbound talent, agile sales execution, and customer success solutions.
            </p>

            <div className="mt-9">
              <a
                href="#solutions"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[44px] text-sm font-semibold text-[#0B1E36] bg-[#00D2C4] hover:bg-[#00BEB1] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Corporate photography grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/corp_global_workspace_1796488109495.jpg"
                  alt="Modern collaborative enterprise customer operations workspace filled with natural daylight"
                  fallbackTitle="Global Collaborative Workspace"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/corp_cx_collaboration_1796488109044.jpg"
                  alt="Diverse customer experience specialists and team leaders collaborating in a bright conference room"
                  fallbackTitle="CX Leadership Alignment"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/corp_specialist_portrait_1796488109161.jpg"
                  alt="Dedicated client experience specialist in a light-filled modern office"
                  fallbackTitle="Dedicated Brand Specialist"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
