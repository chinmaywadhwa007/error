import { PhoneCall } from 'lucide-react'
import backgroundPhoto from '../assets/background.jpg'
import { siteConfig } from '../config/siteConfig'
import { LiveNotificationFeed } from './LiveNotificationFeed'

/**
 * Blurred portrait background shown behind the frosted contact sheet.
 * When the sheet is closed, continuous notifications remain visible and
 * tapping anywhere on the screen reopens the sheet.
 */
export function ContactPage({ isModalOpen, notificationTick = 0, onOpenModal }) {
  const handleScreenTap = (event) => {
    if (isModalOpen) {
      return
    }
    const target = event.target
    if (target instanceof Element && target.closest('a, button')) {
      return
    }
    onOpenModal()
  }

  return (
    <div
      role={isModalOpen ? undefined : 'button'}
      tabIndex={isModalOpen ? -1 : 0}
      aria-label={isModalOpen ? undefined : 'Open contact dialog'}
      onClick={handleScreenTap}
      onKeyDown={(event) => {
        if (!isModalOpen && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          handleScreenTap()
        }
      }}
      className="relative flex min-h-[100dvh] w-full cursor-pointer flex-col items-center justify-between overflow-hidden bg-slate-950 px-4 pt-5 pb-safe focus:outline-none sm:p-6"
    >
      {/* Blurred background photo */}
      <img
        src={backgroundPhoto}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-top blur-2xl brightness-[0.6]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/25 to-slate-950/65"
      />

      {!isModalOpen && (
        <div className="relative z-10 w-full max-w-[420px]">
          <LiveNotificationFeed notificationTick={notificationTick} />
        </div>
      )}

      {!isModalOpen && (
        <div className="relative z-10 mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xl">
          <PhoneCall className="h-3.5 w-3.5 text-blue-300" />
          <span>Tap anywhere to open {siteConfig.brand.name}</span>
        </div>
      )}
    </div>
  )
}
