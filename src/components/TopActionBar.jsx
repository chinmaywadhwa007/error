import { useContactActions } from '../hooks/useContactActions'

/**
 * Compact frosted top helper bar with two pill actions (Dismiss and Call Now),
 * matching the translucent neutral-gray banner style at the top of the screen.
 */
export function TopActionBar({ onDismiss, dismissLabel = 'Dismiss' }) {
  const { callProps } = useContactActions()

  return (
    <div className="w-full rounded-2xl border border-white/45 bg-zinc-300/80 px-3 py-2 text-center text-zinc-900 shadow-sm backdrop-blur-2xl">
      <p className="text-[11px] font-medium leading-snug text-zinc-800">
        Direct line is ready now. Choose an option below to connect or dismiss.
      </p>

      <div className="mt-1.5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onDismiss}
          className="cursor-pointer rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-medium text-zinc-800 underline underline-offset-2 shadow-xs transition hover:bg-white active:scale-95"
        >
          {dismissLabel}
        </button>

        <a
          {...callProps}
          className="rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-bold text-zinc-950 underline underline-offset-2 shadow-xs transition hover:bg-white active:scale-95"
        >
          Call Support
        </a>
      </div>
    </div>
  )
}
