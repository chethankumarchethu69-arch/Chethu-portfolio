import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolio';

export default function About() {
  const currentProgram = EDUCATION[0];
  const previousDegree = EDUCATION[1];
  const primaryCert = CERTIFICATIONS[0];

  return (
    <section id="about" className="scroll-mt-24 border-b border-white/[0.08] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          {/* Left column: About Me narrative */}
          <div className="lg:col-span-6 xl:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E2B97F]">
              01 / About Me
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F3EF] sm:text-4xl">
              MCA student focused on{' '}
              <span className="font-serif font-normal italic text-[#E2B97F]">
                software &amp; databases
              </span>
              .
            </h2>

            <div className="mt-6 space-y-4">
              {PROFILE.aboutIntro && (
                <p className="text-base leading-[1.75] text-[#F4F3EF]/90 sm:text-lg">
                  {PROFILE.aboutIntro}
                </p>
              )}
              <p className="text-base leading-[1.75] text-[#ABA9A0]">
                {PROFILE.careerInterest}
              </p>
            </div>
          </div>

          {/* Right column: Factual Academic & Background Highlights */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="rounded-2xl border border-white/[0.1] bg-[#111115] p-5 sm:p-7">
              <h3 className="border-b border-white/[0.08] pb-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F3EF]">
                Background Snapshot
              </h3>

              <dl className="mt-5 space-y-4">
                {currentProgram && (
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2B97F]/30 bg-[#E2B97F]/10 text-[#E2B97F]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ABA9A0]">
                        Current Programme
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F4F3EF]">
                        {currentProgram.degree} · {PROFILE.programmeShort}
                      </dd>
                      <dd className="text-xs text-[#ABA9A0]">{currentProgram.institution}</dd>
                    </div>
                  </div>
                )}

                {previousDegree && (
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#17171D] text-[#E2B97F]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ABA9A0]">
                        Undergraduate Degree
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F4F3EF]">
                        {previousDegree.degree}
                      </dd>
                      <dd className="text-xs text-[#ABA9A0]">
                        {previousDegree.institution} · {previousDegree.period} · {previousDegree.notes}
                      </dd>
                    </div>
                  </div>
                )}

                {primaryCert && (
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#17171D] text-[#E2B97F]">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ABA9A0]">
                        Certification &amp; Focus
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F4F3EF]">
                        {primaryCert.title} ({primaryCert.issuer})
                      </dd>
                      <dd className="text-xs text-[#ABA9A0]">
                        Software Development &amp; Database Management
                      </dd>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#17171D] text-[#E2B97F]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ABA9A0]">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#F4F3EF]">
                      {PROFILE.location}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
