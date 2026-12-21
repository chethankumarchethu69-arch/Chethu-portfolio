import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const CHANNEL_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const primaryLinks = PROFILE.socials.filter(
    (item) => item.label === 'LinkedIn' || item.label === 'GitHub'
  );
  const extraLinks = PROFILE.socials.filter(
    (item) => item.label !== 'LinkedIn' && item.label !== 'GitHub'
  );

  const handleCopyEmail = async () => {
    if (!PROFILE.hasRealEmail) return;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please add a short message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    if (!PROFILE.hasRealEmail) {
      setFeedback('Add your real email in src/data/portfolio.js to enable mailto links, or use Copy Draft.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Hi ${PROFILE.name},\n\n${formData.message.trim()}\n\n— ${formData.name.trim()} (${formData.email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback('Your email client was opened with this draft ready to send.');
  };

  const handleCopyDraft = async () => {
    if (!validate()) return;
    const text = `To: ${PROFILE.email}\nFrom: ${formData.name.trim()} <${formData.email.trim()}>\n\n${formData.message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('Message draft copied to your clipboard.');
    } catch {
      setFeedback('Unable to access clipboard in this browser.');
    }
  };

  const defaultFormHint = PROFILE.hasRealEmail
    ? 'Opens your default mail app or copies a ready-to-send draft.'
    : 'Add your email in src/data/portfolio.js to enable mailto, or use Copy Draft.';

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Contact Channels (Email, LinkedIn, GitHub) */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E2B97F]">
              06 / Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F3EF] sm:text-4xl">
              Get in{' '}
              <span className="font-serif font-normal italic text-[#E2B97F]">touch</span>.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#ABA9A0]">
              {PROFILE.careerInterest}
            </p>

            <div className="mt-8 space-y-3" aria-label="Direct contact channels">
              {/* Email Channel */}
              <div className="flex flex-col items-stretch gap-3 rounded-xl border border-white/[0.1] bg-[#111115] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2B97F]/30 bg-[#E2B97F]/10 text-[#E2B97F]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ABA9A0]">
                      Email
                    </p>
                    {PROFILE.hasRealEmail ? (
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block break-all font-mono text-xs text-[#F4F3EF] hover:text-[#E2B97F] sm:truncate"
                      >
                        {PROFILE.email}
                      </a>
                    ) : (
                      <span className="block break-all font-mono text-xs text-[#ABA9A0] sm:truncate">
                        [Add Email Address]
                      </span>
                    )}
                  </div>
                </div>

                {PROFILE.hasRealEmail && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] w-full shrink-0 items-center justify-center gap-1.5 rounded-md border border-white/[0.12] bg-[#17171D] px-3 py-1 font-mono text-[11px] text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60 sm:min-h-[34px] sm:w-auto"
                    aria-label={`Copy email address ${PROFILE.email}`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* LinkedIn & GitHub Channels */}
              {primaryLinks.map((social) => {
                const Icon = CHANNEL_ICONS[social.label] || ArrowUpRight;
                const isSet = Boolean(social.href);
                return (
                  <div
                    key={social.label}
                    className={`flex items-center justify-between gap-3 rounded-xl p-4 ${
                      isSet
                        ? 'border border-white/[0.1] bg-[#111115]'
                        : 'border border-dashed border-white/[0.14] bg-[#111115]/45'
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3.5">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isSet
                            ? 'border-[#E2B97F]/30 bg-[#E2B97F]/10 text-[#E2B97F]'
                            : 'border-white/[0.1] bg-[#17171D] text-[#ABA9A0]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ABA9A0]">
                          {social.label}
                        </p>
                        {isSet ? (
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="block truncate font-mono text-xs text-[#F4F3EF] hover:text-[#E2B97F]"
                          >
                            {social.href}
                          </a>
                        ) : (
                          <span className="block truncate font-mono text-xs text-[#ABA9A0]">
                            {social.placeholder}
                          </span>
                        )}
                      </div>
                    </div>

                    {isSet && (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-white/[0.12] bg-[#17171D] px-3 py-1 font-mono text-[11px] text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                );
              })}

              {/* Optional additional links (e.g. Resume / CV) */}
              {extraLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {extraLinks.map((social) =>
                    social.href ? (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#111115] px-4 py-1.5 font-mono text-xs text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        key={social.label}
                        className="inline-flex min-h-[38px] items-center rounded-full border border-dashed border-white/[0.14] bg-[#111115]/40 px-4 py-1.5 font-mono text-xs text-[#ABA9A0]"
                      >
                        {social.placeholder}
                      </span>
                    )
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right column: Accessible Message Composer */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.1] bg-[#111115] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#ABA9A0]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your full name"
                    className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#0A0A0C] px-4 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#8E8C84] focus:border-[#E2B97F]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#ABA9A0]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#0A0A0C] px-4 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#8E8C84] focus:border-[#E2B97F]"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#ABA9A0]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/[0.12] bg-[#0A0A0C] px-4 py-3 text-sm text-[#F4F3EF] placeholder:text-[#8E8C84] focus:border-[#E2B97F]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-[#ABA9A0]" aria-live="polite">
                  {feedback || defaultFormHint}
                </p>
                <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-[#17171D] px-4 py-2.5 text-xs font-medium text-[#F4F3EF] transition-colors hover:border-[#E2B97F]/60 sm:w-auto"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Draft</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#F4F3EF] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2B97F] sm:w-auto"
                  >
                    <span>Compose Email</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
