import { Volume2, VolumeX } from 'lucide-react'

/**
 * Frosted circular mute/unmute toggle for background alert audio playback.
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
      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/95 bg-white/80 text-blue-600 shadow-sm transition hover:bg-white active:scale-95"
    >
      {isMuted ? (
        <VolumeX className="h-5 w-5 text-slate-500" />
      ) : (
        <Volume2 className="h-5 w-5 text-blue-600" />
      )}
    </button>
  )
}
