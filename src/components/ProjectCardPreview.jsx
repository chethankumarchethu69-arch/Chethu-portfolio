// Decorative layout illustration for project cards.
// Marked aria-hidden so screen readers rely only on the real project text.

export default function ProjectCardPreview({
  accent = '#E2B97F',
  tall = false,
}) {
  const heightClass = tall ? 'h-48 sm:h-56 lg:h-full lg:min-h-[260px]' : 'h-40';

  return (
    <div
      aria-hidden="true"
      className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0D11] p-4`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <span
          className="rounded px-2 py-0.5 font-mono text-[10px]"
          style={{ backgroundColor: `${accent}24`, color: accent }}
        >
          TASK WORKSPACE
        </span>
      </div>

      <div className="mt-3 grid flex-1 grid-cols-3 gap-2.5">
        {['To Do', 'Active', 'Done'].map((col, idx) => (
          <div key={col} className="rounded-lg border border-white/[0.06] bg-[#14141A] p-2.5">
            <div className="mb-2 font-mono text-[9px] uppercase tracking-wider text-[#ABA9A0]">
              {col}
            </div>
            <div className="space-y-1.5">
              <div
                className="h-5 rounded bg-white/[0.07]"
                style={idx === 1 ? { borderLeft: `2px solid ${accent}` } : undefined}
              />
              <div className="h-3.5 w-4/5 rounded bg-white/[0.04]" />
              {tall && <div className="hidden h-3.5 w-3/5 rounded bg-white/[0.03] sm:block" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
