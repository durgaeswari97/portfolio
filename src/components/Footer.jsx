import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-[#060a14]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="font-display text-base font-bold text-slate-900 dark:text-white">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            MERN Stack Web Developer • Coimbatore, Tamil Nadu, India
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email Durga Eswari R"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-emerald-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href="#about"
            aria-label="Scroll to top"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-emerald-400"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl border-t border-slate-200/70 px-4 pt-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8 dark:border-slate-800/70 dark:text-slate-500">
        &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, Vite &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
