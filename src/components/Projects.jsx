import { ExternalLink, Info } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import SectionReveal from './SectionReveal';

export default function Projects() {
  return (
    <section id="projects" className="border-b border-[#E6ECF2] bg-[#F0F4F8] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B365D] sm:text-3xl">
            Projects
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[#5B6673] sm:text-base">
            Deployed full-stack web applications, IoT + GenAI systems, and computer vision work.
          </p>

          <div className="mt-8 space-y-6">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className={`overflow-hidden rounded-xl border bg-white shadow-xs transition-shadow hover:shadow-md ${
                  project.featured ? 'border-[#2A7AB8]/45' : 'border-[#DCE6F0]'
                }`}
              >
                <div className="grid lg:grid-cols-12">
                  {/* Project Screenshot Slot (/assets/projects/...) */}
                  <div className="flex items-center justify-center border-b border-[#E6ECF2] bg-[#F8FAFC] p-4 lg:col-span-5 lg:border-r lg:border-b-0">
                    <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#E6ECF2] bg-white">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain object-center"
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold tracking-wide text-[#2A7AB8] uppercase">
                          {project.subtitle}
                        </span>
                        {project.featured && (
                          <span className="rounded-md bg-[#1B365D] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-xl font-bold text-[#1B365D]">
                        {project.title}
                      </h3>

                      <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#5B6673]">
                        {project.summary}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E2E8F0] bg-[#F0F4F8] px-2 py-0.5 text-xs font-medium text-[#1F2933]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Bullet Highlights */}
                      <ul className="mt-4 max-w-[68ch] list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#1F2933] marker:text-[#2A7AB8]">
                        {project.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>

                      {project.note && (
                        <p className="mt-3.5 flex items-start gap-2 rounded-lg border border-[#D5E3F0] bg-[#F0F4F8] px-3 py-2 text-xs text-[#1B365D]">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2A7AB8]" aria-hidden="true" />
                          <span>{project.note}</span>
                        </p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#EDF2F7] pt-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2A7AB8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#216396] sm:text-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#1B365D] transition-colors hover:bg-[#F0F4F8] sm:text-sm"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
