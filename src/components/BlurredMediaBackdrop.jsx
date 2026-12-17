const BLURRED_CARDS = [
  {
    bg: 'from-amber-400/80 via-orange-500/75 to-rose-700/85',
    orb: 'bg-yellow-200/75',
    accent: 'bg-amber-950/55',
  },
  {
    bg: 'from-sky-400/80 via-blue-600/75 to-indigo-900/85',
    orb: 'bg-cyan-200/75',
    accent: 'bg-slate-900/55',
  },
  {
    bg: 'from-rose-400/80 via-pink-600/75 to-purple-900/85',
    orb: 'bg-pink-100/75',
    accent: 'bg-zinc-900/55',
  },
  {
    bg: 'from-emerald-400/75 via-teal-600/75 to-slate-900/85',
    orb: 'bg-emerald-100/75',
    accent: 'bg-zinc-950/55',
  },
]

/**
 * High-contrast, non-explicit blurred dark media-feed backdrop clearly visible
 * behind the frosted modal cards without bundling explicit images.
 */
export function BlurredMediaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#121318]"
    >
      <div className="mx-auto flex h-full w-full max-w-[520px] scale-[1.03] flex-col gap-2.5 px-3 pt-2 blur-[4px]">
        {/* Top bar strip */}
        <div className="flex h-10 items-center justify-between rounded-md bg-zinc-900 px-3">
          <div className="flex items-center gap-2">
            <span className="h-4 w-20 rounded bg-red-500/90" />
            <span className="h-3.5 w-24 rounded-full bg-zinc-600/90" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-10 rounded bg-zinc-500/80" />
            <span className="h-5 w-14 rounded bg-red-600/95" />
          </div>
        </div>

        {/* Highlighted festive/featured banner */}
        <div className="flex h-12 w-full items-center justify-between rounded-md bg-gradient-to-r from-amber-500/75 via-rose-500/70 to-amber-400/75 px-4">
          <span className="h-6 w-12 rounded-full bg-white/40" />
          <span className="h-4 w-32 rounded-full bg-white/75" />
          <span className="h-6 w-12 rounded-full bg-white/40" />
        </div>

        {/* Central glowing abstract player area */}
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-amber-200/85 via-orange-300/75 to-stone-700/90 shadow-inner">
          <div className="absolute -top-6 -left-6 h-36 w-36 rounded-full bg-rose-400/55" />
          <div className="absolute right-4 bottom-2 h-32 w-44 rounded-full bg-sky-400/40" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-black/55 ring-2 ring-white/75">
            <span className="ml-1 h-0 w-0 border-y-[9px] border-y-transparent border-l-[15px] border-l-white" />
          </span>
        </div>

        {/* Tag & action pills */}
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="flex gap-1.5">
            <span className="h-5 w-16 rounded bg-red-600/90" />
            <span className="h-5 w-20 rounded bg-blue-600/85" />
            <span className="h-5 w-14 rounded bg-zinc-600/85" />
          </div>
          <span className="h-6 w-24 rounded bg-amber-400/90" />
        </div>

        {/* Visible colorful thumbnail cards grid */}
        <div className="grid grid-cols-2 gap-2.5 pt-0.5">
          {BLURRED_CARDS.map((card, index) => (
            <div key={index} className="flex flex-col gap-1.5">
              <div
                className={`relative aspect-video w-full overflow-hidden rounded-md bg-gradient-to-br ${card.bg}`}
              >
                <div className={`absolute top-2 left-3 h-10 w-10 rounded-full ${card.orb}`} />
                <div className={`absolute inset-x-0 bottom-0 h-7 ${card.accent}`} />
              </div>
              <div className="h-2.5 w-4/5 rounded bg-zinc-300/75" />
              <div className="h-2 w-1/2 rounded bg-zinc-500/75" />
            </div>
          ))}
        </div>
      </div>

      {/* Light edge shading only so the blurred backdrop reads clearly */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/30" />
    </div>
  )
}
