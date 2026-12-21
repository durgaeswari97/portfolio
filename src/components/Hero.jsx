import { ArrowRight, FileDown, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[#E6ECF2] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-12 lg:px-8">
        {/* Left: Text & Actions */}
        <div className="flex-1 text-center md:text-left">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B6673]">
            <MapPin className="h-4 w-4 text-[#2A7AB8]" aria-hidden="true" />
            <span>{PERSONAL_INFO.location}</span>
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1B365D] sm:text-4xl lg:text-5xl">
            {PERSONAL_INFO.name}
          </h1>

          <p className="mt-2 text-lg font-semibold text-[#2A7AB8] sm:text-xl">
            {PERSONAL_INFO.title}
          </p>

          <p className="mx-auto mt-4 max-w-[62ch] text-base leading-relaxed text-[#5B6673] md:mx-0">
            {PERSONAL_INFO.valueStatement}
          </p>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142847]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#2A7AB8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1B365D] transition-colors hover:bg-[#F0F4F8]"
            >
              <FileDown className="h-4 w-4 text-[#2A7AB8]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Small Links Row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-[#5B6673] md:justify-start">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2A7AB8]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2A7AB8]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2A7AB8]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Right: Circular Photo */}
        <div className="shrink-0">
          <div className="mx-auto h-[120px] w-[120px] overflow-hidden rounded-full border-[3px] border-[#2A7AB8] bg-[#F0F4F8] shadow-sm md:h-[160px] md:w-[160px]">
            <picture className="block h-full w-full">
              <source
                srcSet="/assets/photo.webp 1x, /assets/photo@2x.webp 2x"
                type="image/webp"
              />
              <img
                src="/assets/photo.jpg"
                alt="Durga Eswari R"
                width={160}
                height={160}
                loading="eager"
                decoding="async"
                className="h-full w-full scale-[1.08] object-cover object-top"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
