import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-b border-white/[0.08] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E2B97F]">
              02 / Education
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F3EF] sm:text-4xl">
              Academic{' '}
              <span className="font-serif font-normal italic text-[#E2B97F]">qualifications</span>.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#ABA9A0]">
            MCA (Current) · BCA (Completed)
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {EDUCATION.map((item) => (
            <li
              key={item.degree}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#111115] p-5 transition-colors hover:border-white/[0.2] sm:p-7 lg:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2B97F]/30 bg-[#E2B97F]/10 text-[#E2B97F]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#E2B97F]/30 bg-[#E2B97F]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#E2B97F]">
                      {item.status}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#ABA9A0]">{item.period}</span>
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#F4F3EF]">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#F4F3EF]/85">
                  {item.institution}
                </p>
              </div>

              {item.notes && (
                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <span className="inline-block rounded-md border border-white/[0.08] bg-[#17171D] px-3 py-1 font-mono text-xs text-[#ABA9A0]">
                    {item.notes}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
