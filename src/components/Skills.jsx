import { BrainCircuit, Code2, Cpu, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  web: Code2,
  tools: Wrench,
  ml: BrainCircuit,
  iot: Cpu,
};

const ACCENT_STYLES = {
  emerald: {
    iconWrap:
      'bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-400',
    badge:
      'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300',
  },
  indigo: {
    iconWrap:
      'bg-indigo-500/10 text-indigo-600 ring-1 ring-indigo-500/20 dark:bg-indigo-500/15 dark:text-indigo-400',
    badge:
      'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300',
  },
  cyan: {
    iconWrap:
      'bg-cyan-500/10 text-cyan-600 ring-1 ring-cyan-500/20 dark:bg-cyan-500/15 dark:text-cyan-400',
    badge:
      'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-500/15 dark:hover:text-cyan-300',
  },
  violet: {
    iconWrap:
      'bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 dark:bg-violet-500/15 dark:text-violet-400',
    badge:
      'border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:bg-violet-500/15 dark:hover:text-violet-300',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
            Technical Arsenal
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Hands-on stack spanning full-stack MERN web applications, cloud deployment, machine learning, and embedded IoT + local GenAI.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const styles = ACCENT_STYLES[category.accent] || ACCENT_STYLES.emerald;

            return (
              <div
                key={category.id}
                className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-emerald-500/30 dark:hover:shadow-emerald-950/20"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.iconWrap}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${styles.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
