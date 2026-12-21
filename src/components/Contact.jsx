import { useState } from 'react';
import { Check, Copy, FileDown, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import SectionReveal from './SectionReveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="border-b border-[#E6ECF2] bg-[#F0F4F8] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="rounded-xl border border-[#DCE6F0] bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1B365D] sm:text-3xl">
                  Contact
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#5B6673] sm:text-base">
                  Open to MERN Stack and full-stack web development internships. Reach out directly by email or connect on LinkedIn and GitHub.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#1F2933]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Mail className="h-4 w-4 text-[#2A7AB8]" aria-hidden="true" />
                    <span>{PERSONAL_INFO.email}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-[#5B6673]">
                    <MapPin className="h-4 w-4 text-[#2A7AB8]" aria-hidden="true" />
                    <span>{PERSONAL_INFO.location}</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2A7AB8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#216396]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1B365D] transition-colors hover:bg-[#F0F4F8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2A7AB8]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#5B6673]" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDF2F7] pt-5">
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCE6F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-medium text-[#1B365D] transition-colors hover:border-[#2A7AB8] hover:text-[#2A7AB8]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCE6F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-medium text-[#1B365D] transition-colors hover:border-[#2A7AB8] hover:text-[#2A7AB8]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#142847]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
