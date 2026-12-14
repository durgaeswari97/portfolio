import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
            Career Timeline
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Internship Experience
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Hands-on industry internships and technical training across front-end, full-stack MERN, AI/Data Science, and Java.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-indigo-500 before:to-slate-300 md:before:left-6 dark:before:to-slate-800">
          {EXPERIENCES.map((exp, index) => (
            <div key={`${exp.company}-${index}`} className="relative pl-12 md:pl-16">
              {/* Timeline Node */}
              <div className="absolute top-1.5 left-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-emerald-500 bg-white shadow-sm md:left-3.5 dark:bg-slate-950">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-emerald-500/30">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Briefcase className="h-4 w-4 text-emerald-500" />
                      <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                        {exp.role}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800">
                      <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800">
                      <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {exp.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
