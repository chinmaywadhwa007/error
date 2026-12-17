import { PhoneCall } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { BlurredMediaBackdrop } from './BlurredMediaBackdrop'
import { BottomStatusCard } from './BottomStatusCard'
import { LiveNotificationFeed } from './LiveNotificationFeed'
import { TopActionBar } from './TopActionBar'

/**
 * Blurred dark media-style backdrop shown behind the frosted contact sheet.
 * When the sheet is closed, the top/bottom frosted bars and message feed remain
 * visible and tapping anywhere on the screen reopens the sheet.
 */
export function ContactPage({ isModalOpen, notificationTick = 0, onOpenModal }) {
  const handleScreenTap = (event) => {
    if (isModalOpen) {
      return
    }
    const target = event.target
    if (target instanceof Element && target.closest('a, button, [data-sonner-toaster]')) {
      return
    }
    onOpenModal()
  }

  return (
    <div
      onClick={handleScreenTap}
      className="relative flex min-h-[100dvh] w-full cursor-pointer flex-col items-center justify-between overflow-hidden bg-[#0e0f12] px-3 pt-1.5 pb-2.5 pb-safe focus:outline-none sm:px-5 sm:py-4"
    >
      <BlurredMediaBackdrop />

      {!isModalOpen && (
        <div className="relative z-10 flex w-full max-w-[368px] flex-col gap-1.5">
          <TopActionBar onDismiss={onOpenModal} dismissLabel="Open Card" />
          <LiveNotificationFeed notificationTick={notificationTick} />
        </div>
      )}

      {!isModalOpen && (
        <button
          type="button"
          onClick={onOpenModal}
          className="relative z-10 my-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xl transition hover:bg-white/20 active:scale-95"
        >
          <PhoneCall className="h-3.5 w-3.5 text-blue-300" />
          <span>Tap anywhere to open {siteConfig.brand.name}</span>
        </button>
      )}

      {!isModalOpen && (
        <div className="relative z-10 w-full max-w-[368px]">
          <BottomStatusCard />
        </div>
      )}
    </div>
  )
}
