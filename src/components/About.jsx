import { PERSONAL_INFO, QUICK_FACTS } from '../data/portfolioData';
import SectionReveal from './SectionReveal';

export default function About() {
  return (
    <section id="about" className="bg-[#F0F4F8] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B365D] sm:text-3xl">
            About
          </h2>

          <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#1F2933]">
            {PERSONAL_INFO.objective}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-[#DCE6F0] bg-white px-4 py-3.5 shadow-xs"
              >
                <dt className="text-xs font-semibold tracking-wide text-[#5B6673] uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#1B365D]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </SectionReveal>
      </div>
    </section>
  );
}
