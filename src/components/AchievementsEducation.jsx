import { Award, BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, HACKATHON } from '../data/portfolioData';

export default function AchievementsEducation() {
  return (
    <section
      id="achievements"
      className="border-y border-slate-200/70 bg-slate-100/60 py-16 sm:py-20 dark:border-slate-800/60 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
            Milestones &amp; Academics
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Hackathon, Certifications &amp; Education
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            National hackathon recognition, verified certifications, and academic track record.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Hackathon & Certifications */}
          <div className="space-y-6 lg:col-span-7">
            {/* SIH 2026 Highlight Card */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-500/35 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-7 dark:border-emerald-500/30 dark:bg-slate-900/80">
              <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-emerald-500/10 blur-2xl" />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <Trophy className="h-3.5 w-3.5" />
                  {HACKATHON.status}
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {HACKATHON.team}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                {HACKATHON.event}
              </h3>
              <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {HACKATHON.project}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {HACKATHON.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {HACKATHON.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Certifications
                </h3>
              </div>

              <div className="space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="flex items-start gap-3">
                      <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {cert.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education */}
          <div id="education" className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900/75">
              <div className="mb-6 flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Education
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Academic Background
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {EDUCATION.map((edu, index) => (
                  <div
                    key={edu.degree}
                    className={`rounded-xl border p-4 transition-colors ${
                      index === 0
                        ? 'border-emerald-500/35 bg-emerald-500/5 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                        : 'border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/45'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {edu.period}
                      </span>
                    </div>
                    <h4 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-2 inline-block rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-xs dark:bg-slate-900 dark:text-slate-200">
                      {edu.score}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
