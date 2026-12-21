import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export default function Certifications() {
  const isSingleCert = CERTIFICATIONS.length === 1;
  const verifiedCount = CERTIFICATIONS.filter((cert) => !cert.isPlaceholder).length;

  return (
    <section
      id="certifications"
      className="scroll-mt-24 border-b border-white/[0.08] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E2B97F]">
              05 / Certifications
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F3EF] sm:text-4xl">
              Verified training &amp;{' '}
              <span className="font-serif font-normal italic text-[#E2B97F]">
                certifications
              </span>
              .
            </h2>
          </div>
          <p className="font-mono text-xs text-[#ABA9A0]">
            {verifiedCount} {verifiedCount === 1 ? 'Certification' : 'Certifications'}
          </p>
        </div>

        <ul
          className={`mt-10 grid gap-6 lg:mt-12 ${
            isSingleCert ? 'max-w-2xl grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.index}
              className={`flex flex-col justify-between rounded-2xl p-5 transition-colors duration-300 sm:p-6 ${
                cert.isPlaceholder
                  ? 'border border-dashed border-white/[0.14] bg-[#111115]/45'
                  : 'border border-white/[0.1] bg-[#111115] hover:border-white/[0.2] hover:bg-[#15151B]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      cert.isPlaceholder
                        ? 'border-dashed border-white/[0.14] bg-[#17171D]/50 text-[#ABA9A0]'
                        : 'border-[#E2B97F]/30 bg-[#E2B97F]/10 text-[#E2B97F]'
                    }`}
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#E2B97F]">{cert.index}</span>
                    <span className="rounded-full border border-white/[0.1] bg-[#17171D] px-2.5 py-0.5 font-mono text-[11px] text-[#ABA9A0]">
                      {cert.date}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F4F3EF]">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#ABA9A0]">
                  Issuer: <span className="text-[#F4F3EF]/85">{cert.issuer}</span>
                </p>

                {cert.summary && (
                  <p className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-[#ABA9A0]">
                    {cert.summary}
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-4">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E2B97F] hover:underline"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#ABA9A0]">
                    {cert.credentialPlaceholder}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
