import { Award } from 'lucide-react';
import { HACKATHON } from '../data/portfolioData';
import SectionReveal from './SectionReveal';

export default function Hackathon() {
  return (
    <section id="hackathon" className="border-b border-[#E6ECF2] bg-[#F0F4F8] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B365D] sm:text-3xl">
            Hackathon
          </h2>

          <div className="mt-6 rounded-xl border border-[#DCE6F0] bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4F8] text-[#2A7AB8]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1B365D]">
                    {HACKATHON.event}
                  </h3>
                  <p className="text-xs font-medium text-[#5B6673]">
                    {HACKATHON.team}
                  </p>
                </div>
              </div>

              <span className="rounded-lg bg-[#1B365D] px-3 py-1 text-xs font-semibold text-white">
                {HACKATHON.status}
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-[#2A7AB8] sm:text-base">
              {HACKATHON.project}
            </p>

            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#1F2933]">
              {HACKATHON.description}
            </p>

            <div className="mt-4">
              <p className="text-xs font-semibold tracking-wide text-[#5B6673] uppercase">
                Proposed Stack
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {HACKATHON.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#E2E8F0] bg-[#F0F4F8] px-2.5 py-1 text-xs font-medium text-[#1F2933]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
