const BLURRED_TILES = [
  'from-stone-700/70 via-zinc-800/80 to-neutral-900/90',
  'from-amber-900/45 via-stone-800/80 to-zinc-900/90',
  'from-slate-700/60 via-zinc-800/80 to-neutral-900/90',
  'from-rose-950/50 via-stone-800/80 to-zinc-900/90',
]

/**
 * Pure-CSS non-explicit blurred dark media backdrop mimicking an out-of-focus
 * dark video page layout behind the modal without bundling explicit imagery.
 */
export function BlurredMediaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0e0f12]"
    >
      {/* Out-of-focus media layout silhouettes */}
      <div className="mx-auto flex h-full w-full max-w-[520px] scale-105 flex-col gap-3 px-3 pt-2 opacity-80 blur-[14px] brightness-[0.72]">
        {/* Dark top nav bar silhouette */}
        <div className="flex h-10 items-center justify-between rounded-md bg-zinc-900/95 px-3">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-20 rounded bg-red-600/75" />
            <span className="h-3 w-24 rounded-full bg-zinc-700/75" />
          </div>
          <span className="h-5 w-14 rounded bg-red-600/80" />
        </div>

        {/* Warm ambient banner accent */}
        <div className="h-12 w-full rounded-md bg-gradient-to-r from-amber-700/35 via-amber-500/25 to-stone-700/35" />

        {/* Central muted media player frame */}
        <div className="relative flex aspect-[16/10] w-full items-center justify-center rounded-lg bg-gradient-to-br from-stone-400/35 via-amber-900/25 to-zinc-800/85">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/25">
            <span className="ml-1 h-0 w-0 border-y-[8px] border-y-transparent border-l-[14px] border-l-white/75" />
          </span>
        </div>

        {/* Action chips strip */}
        <div className="flex gap-2">
          <span className="h-4 w-20 rounded bg-zinc-700/60" />
          <span className="h-4 w-16 rounded bg-amber-500/50" />
          <span className="h-4 w-24 rounded bg-zinc-700/55" />
        </div>

        {/* Blurred thumbnail card grid below */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {BLURRED_TILES.map((gradientClass, index) => (
            <div key={index} className="flex flex-col gap-1.5">
              <div className={`aspect-video w-full rounded-md bg-gradient-to-br ${gradientClass}`} />
              <div className="h-2.5 w-4/5 rounded bg-zinc-700/60" />
            </div>
          ))}
        </div>
      </div>

      {/* Neutral dark vignette matching modal overlay grading */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/65" />
    </div>
  )
}
