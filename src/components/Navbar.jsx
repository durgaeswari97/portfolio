import { useEffect, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-shadow duration-200 ${
        scrolled
          ? 'border-[#D9E2EC] bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-[#E6ECF2] bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-[#1B365D] transition-colors hover:text-[#2A7AB8]"
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#5B6673] transition-colors hover:bg-[#F0F4F8] hover:text-[#1B365D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2A7AB8] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#216396] sm:inline-flex"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9E2EC] bg-white text-[#1B365D] transition-colors hover:bg-[#F0F4F8] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6ECF2] bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#1F2933] transition-colors hover:bg-[#F0F4F8] hover:text-[#1B365D]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2A7AB8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#216396] sm:hidden"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
