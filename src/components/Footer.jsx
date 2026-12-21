import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#ABA9A0] sm:flex-row sm:px-6 lg:px-8 xl:max-w-7xl">
        <p className="text-center font-mono sm:text-left">
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.programmeShort}, {PROFILE.institution}.
        </p>
        <a
          href="#top"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 font-mono transition-colors hover:text-[#E2B97F]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
