import { Volume2, VolumeX } from 'lucide-react'

/**
 * Subtle mute/unmute toggle for background alert audio playback.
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
      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-zinc-600 text-white shadow-sm transition hover:bg-zinc-500 active:scale-95"
    >
      {isMuted ? (
        <VolumeX className="h-4 w-4 text-zinc-200" />
      ) : (
        <Volume2 className="h-4 w-4 text-white" />
      )}
    </button>
  )
}
