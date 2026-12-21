import { Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import SectionReveal from './SectionReveal';

export default function Experience() {
  return (
    <section id="experience" className="border-b border-[#E6ECF2] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B365D] sm:text-3xl">
            Experience
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[#5B6673] sm:text-base">
            Internships and hands-on training across front-end, full-stack MERN, AI/Data Science, and Java.
          </p>

          <div className="relative mt-8 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-0.5 before:bg-[#D9E2EC]">
            {EXPERIENCES.map((exp, index) => (
              <div key={`${exp.company}-${index}`} className="relative pl-9 sm:pl-11">
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#2A7AB8] bg-white"
                />

                <div className="rounded-xl border border-[#DCE6F0] bg-white p-5 shadow-xs">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-base font-bold text-[#1B365D] sm:text-lg">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#2A7AB8]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#5B6673]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#2A7AB8]" aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#2A7AB8]" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 max-w-[68ch] list-disc space-y-1 pl-4 text-sm leading-relaxed text-[#1F2933] marker:text-[#2A7AB8]">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
