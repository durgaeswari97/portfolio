import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/70 py-16 sm:py-24 dark:border-slate-800/60"
    >
      {/* Decorative gradient glow & dot grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/10" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/10" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Intro & CTAs */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Open to Full-Stack / MERN Developer Opportunities</span>
          </div>

          <p className="text-base font-medium text-slate-600 sm:text-lg dark:text-slate-400">
            Hello, I&apos;m
          </p>

          <h1 className="mt-1 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {PERSONAL_INFO.name}
          </h1>

          <h2 className="mt-3 font-display text-xl font-bold sm:text-2xl lg:text-3xl">
            <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 bg-clip-text text-transparent">
              {PERSONAL_INFO.role}
            </span>
            <span className="text-slate-400 dark:text-slate-500"> | </span>
            <span className="text-slate-700 dark:text-slate-200">MCA Student</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {PERSONAL_INFO.summary}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>{PERSONAL_INFO.location}</span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_INFO.featuredLiveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:shadow-emerald-500/20 dark:hover:bg-emerald-400"
            >
              <span>View Live Project</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-5 py-3 text-sm font-semibold text-indigo-700 transition-all hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-500/15 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-500" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </div>
        </div>

        {/* Right: Developer Highlight Card */}
        <div className="lg:col-span-5">
          <div className="animate-float-slow relative rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/40">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-emerald-500" />
                developer.profile.json
              </span>
            </div>

            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-6 text-slate-700 sm:text-[13px] dark:text-slate-300">
              <code>
                <span className="text-slate-400">{'{'}</span>
                {'\n'}
                {'  '}
                <span className="text-indigo-600 dark:text-indigo-400">&quot;name&quot;</span>:{' '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;Durga Eswari R&quot;
                </span>
                ,{'\n'}
                {'  '}
                <span className="text-indigo-600 dark:text-indigo-400">&quot;degree&quot;</span>:{' '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;MCA (2025–2027)&quot;
                </span>
                ,{'\n'}
                {'  '}
                <span className="text-indigo-600 dark:text-indigo-400">&quot;cgpa&quot;</span>:{' '}
                <span className="text-amber-600 dark:text-amber-400">8.17</span>,{'\n'}
                {'  '}
                <span className="text-indigo-600 dark:text-indigo-400">&quot;coreStack&quot;</span>:{' '}
                <span className="text-slate-500">[</span>
                {'\n    '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;MongoDB&quot;, &quot;Express&quot;, &quot;React&quot;, &quot;Node&quot;
                </span>
                {'\n  '}
                <span className="text-slate-500">]</span>,{'\n'}
                {'  '}
                <span className="text-indigo-600 dark:text-indigo-400">&quot;interests&quot;</span>:{' '}
                <span className="text-slate-500">[</span>
                {'\n    '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;Scalable Web&quot;, &quot;AI/ML&quot;, &quot;IoT&quot;
                </span>
                {'\n  '}
                <span className="text-slate-500">]</span>
                {'\n'}
                <span className="text-slate-400">{'}'}</span>
              </code>
            </pre>

            {/* Quick Recruiter Metrics */}
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
              <div className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/60">
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  8.17
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  MCA CGPA
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/60">
                <p className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  Live
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  MERN Deployed
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/60">
                <p className="font-display text-lg font-bold text-indigo-600 dark:text-indigo-400">
                  SIH &apos;26
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Next Level
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
