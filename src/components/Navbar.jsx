import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ activeSection }) {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleCopyEmail = async () => {
    if (!PROFILE.hasRealEmail) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
      return;
    }
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0A0A0C]/85 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <a
          href="#top"
          className="group inline-flex min-h-[40px] min-w-0 items-center gap-2.5 rounded-lg pr-2 text-sm font-medium tracking-tight text-[#F4F3EF]"
          aria-label={`${PROFILE.name} — Back to top`}
        >
          <span className="shrink-0 font-serif text-2xl italic tracking-tight text-[#E2B97F] transition-transform duration-300 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span className="inline-flex min-w-0 items-center gap-2">
            <span className="truncate font-mono text-xs uppercase tracking-[0.12em] text-[#F4F3EF]/90">
              {PROFILE.name}
            </span>
            <span className="hidden rounded-full border border-white/[0.1] bg-[#14141A] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E2B97F] xl:inline-flex">
              {PROFILE.programmeShort}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[40px] items-center rounded-full px-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-white/[0.07] font-medium text-[#F4F3EF]'
                    : 'text-[#ABA9A0] hover:bg-white/[0.04] hover:text-[#F4F3EF]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="ml-2 h-1.5 w-1.5 rounded-full bg-[#E2B97F]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="hidden min-h-[40px] items-center gap-2 rounded-full border border-white/[0.12] bg-[#111115] px-4 py-2 text-xs font-mono text-[#F4F3EF] transition-all hover:border-[#E2B97F]/60 hover:bg-[#17171D] sm:inline-flex"
            aria-label={
              PROFILE.hasRealEmail ? `Copy email address ${PROFILE.email}` : 'Jump to contact details'
            }
          >
            {PROFILE.hasRealEmail ? (
              copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#E2B97F]" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )
            ) : (
              <>
                <Mail className="h-3.5 w-3.5 text-[#E2B97F]" aria-hidden="true" />
                <span>Contact</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#111115] text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${PROFILE.email} to clipboard` : ''}
      </span>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.08] bg-[#0A0A0C]/95 px-4 py-4 backdrop-blur-xl sm:px-6 lg:hidden"
        >
          <nav className="grid gap-1 sm:grid-cols-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-white/[0.07] font-medium text-[#F4F3EF]'
                      : 'text-[#ABA9A0] hover:bg-white/[0.04] hover:text-[#F4F3EF]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E2B97F]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#111115] px-4 py-2.5 text-xs font-mono text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60 sm:col-span-2"
            >
              {PROFILE.hasRealEmail && copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Email Copied</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#E2B97F]" aria-hidden="true" />
                  <span className="min-w-0 truncate">{PROFILE.email}</span>
                </>
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
