import { BadgeCheck, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import SectionReveal from './SectionReveal';

export default function EducationCertifications() {
  return (
    <section id="education" className="border-b border-[#E6ECF2] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Education Column */}
            <div>
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#2A7AB8]" aria-hidden="true" />
                <h2 className="text-2xl font-bold tracking-tight text-[#1B365D]">
                  Education
                </h2>
              </div>

              <div className="mt-6 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-[#DCE6F0] bg-white p-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-bold text-[#1B365D]">
                        {edu.degree}
                      </h3>
                      <span className="text-xs font-medium text-[#5B6673]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#5B6673]">
                      {edu.institution}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#1F2933]">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Column */}
            <div>
              <div className="flex items-center gap-2.5">
                <BadgeCheck className="h-5 w-5 text-[#2A7AB8]" aria-hidden="true" />
                <h2 className="text-2xl font-bold tracking-tight text-[#1B365D]">
                  Certifications
                </h2>
              </div>

              <div className="mt-6 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-[#DCE6F0] bg-white p-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-bold text-[#1B365D]">
                        {cert.title}
                      </h3>
                      <span className="text-xs font-medium text-[#5B6673]">
                        {cert.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#5B6673]">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
