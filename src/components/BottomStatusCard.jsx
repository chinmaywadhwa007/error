import { Headset, Smartphone } from 'lucide-react'
import { useContactActions } from '../hooks/useContactActions'

/**
 * Frosted bottom status card matching the top notification grading with quick
 * Direct Support link and live availability indicator.
 */
export function BottomStatusCard() {
  const { callProps, phoneDisplay } = useContactActions()

  return (
    <div className="w-full rounded-[22px] border border-white/55 bg-zinc-200/90 px-4 py-2.5 text-zinc-900 shadow-[0_14px_34px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-zinc-900 text-white shadow-xs">
            <Headset className="h-3 w-3" />
          </span>
          <span className="text-[12.5px] font-semibold text-zinc-900">Direct Desk</span>
        </div>

        <a
          {...callProps}
          className="text-[12px] font-semibold text-blue-600 underline-offset-2 hover:underline"
        >
          Direct Support
        </a>
      </div>

      <div className="mt-1.5 flex flex-col items-center text-center">
        <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-white/70 text-zinc-800 ring-1 ring-black/10">
          <Smartphone className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-zinc-200" />
        </div>
        <p className="mt-1 text-[12px] font-bold leading-tight text-zinc-950">
          Direct line available · {phoneDisplay}
        </p>
      </div>
    </div>
  )
}
