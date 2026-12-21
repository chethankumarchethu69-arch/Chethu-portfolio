import { ArrowDownRight, ArrowUpRight, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Hero() {
  return (
    <section
      id="top"
      className="scroll-mt-24 relative overflow-hidden border-b border-white/[0.08]"
    >
      <div className="editorial-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20 xl:max-w-7xl xl:pb-28 xl:pt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
          {/* Primary Hero Column */}
          <div className="lg:col-span-7">
            <div className="animate-fade-up mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#111115]/90 px-3.5 py-1.5 text-xs font-mono text-[#ABA9A0]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="motion-ping-safe absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E2B97F] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E2B97F]" />
              </span>
              <span>{PROFILE.role}</span>
            </div>

            <div className="animate-fade-up-delay-1">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#E2B97F]">
                Portfolio · Home
              </p>
              <h1 className="text-[clamp(2.35rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F3EF]">
                <span className="block">{PROFILE.headlineLead}</span>
                <span className="mt-1 block font-serif text-[clamp(1.75rem,3.6vw,3.1rem)] font-normal italic tracking-[-0.01em] text-[#E2B97F]">
                  {PROFILE.headlineAccent}
                </span>
              </h1>
            </div>

            <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-base leading-[1.75] text-[#ABA9A0] sm:text-lg">
              {PROFILE.aboutIntro || PROFILE.careerInterest}
            </p>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#about"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#F4F3EF] px-6 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2B97F] sm:w-auto"
              >
                <span>About Me</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#education"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-[#111115] px-6 py-2.5 text-sm font-medium text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60 hover:text-[#E2B97F] sm:w-auto"
              >
                <span>Education &amp; Certifications</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Academic & Candidate Snapshot Card */}
          <aside
            className="animate-fade-up-delay-2 lg:col-span-5"
            aria-label="Academic profile summary"
          >
            <div className="rounded-2xl border border-white/[0.1] bg-[#111115]/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2B97F]/30 bg-[#E2B97F]/10 text-[#E2B97F]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2B97F]">
                      Academic Profile
                    </p>
                    <p className="text-sm font-semibold text-[#F4F3EF]">{PROFILE.name}</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/[0.1] bg-[#17171D] px-2.5 py-1 font-mono text-[11px] text-[#F4F3EF]">
                  {PROFILE.programmeShort}
                </span>
              </div>

              <dl className="mt-5 space-y-3.5">
                {PROFILE.snapshot.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 border-b border-white/[0.05] pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ABA9A0]">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#F4F3EF] sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
