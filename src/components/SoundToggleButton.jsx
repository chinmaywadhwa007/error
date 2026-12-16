import { Volume2, VolumeX } from 'lucide-react'

/**
 * Subtle mute/unmute toggle for popup, tap, and notification alert chimes.
 */
export function SoundToggleButton({ isMuted, onToggle }) {
  return (
    <button
      type="button"
      data-sound-toggle
      onClick={onToggle}
      aria-pressed={!isMuted}
      aria-label={isMuted ? 'Unmute alert sounds' : 'Mute alert sounds'}
      title={isMuted ? 'Alert sound off — tap to enable' : 'Alert sound on — tap to mute'}
      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white backdrop-blur-xl transition hover:bg-slate-800 active:scale-95"
    >
      {isMuted ? (
        <VolumeX className="h-4 w-4 text-slate-300" />
      ) : (
        <Volume2 className="h-4 w-4 text-emerald-300" />
      )}
    </button>
  )
}
