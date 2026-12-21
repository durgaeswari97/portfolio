import { Code2, Cpu, Terminal, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionReveal from './SectionReveal';

const CATEGORY_ICONS = {
  web: Code2,
  tools: Wrench,
  programming: Terminal,
  iot: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="border-b border-[#E6ECF2] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B365D] sm:text-3xl">
            Skills
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[#5B6673] sm:text-base">
            Core technologies across full-stack MERN development, deployment, programming, and IoT + GenAI.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              return (
                <div
                  key={category.id}
                  className="rounded-xl border border-[#DCE6F0] bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4F8] text-[#2A7AB8]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[#1B365D]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F0F4F8] px-2.5 py-1 text-xs font-medium text-[#1F2933]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
