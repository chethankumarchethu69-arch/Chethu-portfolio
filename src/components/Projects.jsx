import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import ProjectCardPreview from './ProjectCardPreview';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const isSingleProject = PROJECTS.length === 1;

  return (
    <section id="projects" className="scroll-mt-24 border-b border-white/[0.08] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E2B97F]">
              03 / Projects
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F3EF] sm:text-4xl">
              Selected{' '}
              <span className="font-serif font-normal italic text-[#E2B97F]">project work</span>.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#ABA9A0]">
            {PROJECTS.length} {PROJECTS.length === 1 ? 'Project' : 'Projects'}
          </p>
        </div>

        <div
          className={`mt-10 grid gap-6 lg:mt-12 ${
            isSingleProject ? 'grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`group rounded-2xl border border-white/[0.1] bg-[#111115] p-5 transition-colors duration-300 hover:border-white/[0.2] hover:bg-[#14141A] sm:p-7 ${
                isSingleProject
                  ? 'grid gap-6 lg:grid-cols-12 lg:gap-8'
                  : 'flex flex-col justify-between'
              }`}
            >
              {/* Consistent top metadata bar across all cards and viewports */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4 font-mono text-xs text-[#ABA9A0] ${
                  isSingleProject ? 'lg:col-span-12' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span style={{ color: project.accent }}>{project.index}</span>
                  <span aria-hidden="true">—</span>
                  <span>{project.category}</span>
                </div>
                <span>{project.year}</span>
              </div>

              <div className={isSingleProject ? 'lg:col-span-5' : 'mt-5'}>
                <ProjectCardPreview accent={project.accent} tall={isSingleProject} />
              </div>

              <div
                className={`flex flex-col justify-between ${
                  isSingleProject ? 'lg:col-span-7' : 'mt-5 flex-1'
                }`}
              >
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#F4F3EF] transition-colors group-hover:text-[#E2B97F] sm:text-2xl">
                    {project.title}
                  </h3>

                  {/* Project Purpose */}
                  <div className="mt-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E2B97F]">
                      Purpose
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#ABA9A0] sm:text-base">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="mt-4 border-t border-white/[0.07] pt-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ABA9A0]">
                      Features
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {project.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F4F3EF]/85"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.accent }}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Technologies Used & Action */}
                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ABA9A0]">
                    Technologies Used
                  </h4>
                  <div className="mt-2.5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.07] bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-[#F4F3EF]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/[0.14] bg-[#17171D] px-4 py-1.5 font-mono text-xs font-medium text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60 hover:text-[#E2B97F] sm:w-auto"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
