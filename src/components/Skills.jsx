import { useState } from 'react';
import { Braces, Code2, Cpu, Database, FileCode2, Palette } from 'lucide-react';
import { SKILL_GROUPS, TECHNICAL_SKILLS } from '../data/portfolio';

const SKILL_CATEGORIES = ['All', 'Languages', 'Web', 'Database'];

const SKILL_ICONS = {
  Java: Cpu,
  Python: Code2,
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
  SQL: Database,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleSkills =
    activeCategory === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="scroll-mt-24 border-b border-white/[0.08] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E2B97F]">
              04 / Technical Skills
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F3EF] sm:text-4xl">
              Languages, web fundamentals &amp;{' '}
              <span className="font-serif font-normal italic text-[#E2B97F]">
                database skills
              </span>
              .
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter technical skills by category"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 font-mono text-xs transition-all ${
                      isActive
                        ? 'bg-[#F4F3EF] font-medium text-[#0A0A0C]'
                        : 'border border-white/[0.12] bg-[#111115] text-[#ABA9A0] hover:border-white/[0.25] hover:text-[#F4F3EF]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-[11px] text-[#ABA9A0]" aria-live="polite">
              Showing {visibleSkills.length} of {TECHNICAL_SKILLS.length} technical skills
            </p>
          </div>
        </div>

        {/* 6 Technical Skill Cards */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {visibleSkills.map((skill) => {
            const Icon = SKILL_ICONS[skill.name] || Code2;
            return (
              <li
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111115] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.22] hover:bg-[#15151B] sm:p-6"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
                  style={{ backgroundColor: skill.accent }}
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#17171D]"
                      style={{ color: skill.accent }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ABA9A0]">
                        {skill.category}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-[#F4F3EF]">
                        {skill.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className="rounded-md border border-white/[0.08] bg-[#17171D] px-2 py-1 font-mono text-[11px] font-medium"
                    style={{ color: skill.accent }}
                  >
                    {skill.code}
                  </span>
                </div>

                <p className="relative mt-4 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-[#ABA9A0]">
                  {skill.focus}
                </p>

                <div className="relative mt-4 flex items-center justify-between font-mono text-[11px] text-[#ABA9A0]">
                  <span style={{ color: skill.accent }}>{skill.index}</span>
                  <span
                    className="h-1.5 w-12 rounded-full bg-white/[0.07] overflow-hidden"
                    aria-hidden="true"
                  >
                    <span
                      className="block h-full w-full rounded-full opacity-75 transition-transform duration-300 group-hover:scale-x-105"
                      style={{ backgroundColor: skill.accent }}
                    />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Supporting Competency & Focus Areas */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#111115]/70 p-5 sm:p-6 xl:flex-row xl:items-center"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#ABA9A0]">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/[0.1] bg-[#17171D] px-3.5 py-1.5 font-mono text-xs text-[#F4F3EF]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
