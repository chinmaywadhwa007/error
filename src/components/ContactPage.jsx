import { motion } from 'framer-motion'
import { BadgeCheck, Copy, PhoneCall } from 'lucide-react'
import backgroundPhoto from '../assets/background.jpg'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'
import { usePopPulse } from '../hooks/usePopPulse'
import { ContactDetailsPanel } from './ContactDetailsPanel'
import { LiveNotificationFeed } from './LiveNotificationFeed'
import { SoundToggleButton } from './SoundToggleButton'

/**
 * Full-screen mobile contact view with continuous top notification feed and
 * detailed frosted glass profile card with clean breathing room below.
 */
export function ContactPage({
  isModalOpen,
  notificationTick = 0,
  isMuted = false,
  onToggleMute,
  onOpenModal,
}) {
  const { callProps, copyPhoneNumber, phoneDisplay } = useContactActions()
  const cardPopScope = usePopPulse(notificationTick, !isModalOpen)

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
      onClick={handleScreenTap}
      className="relative flex min-h-[100dvh] w-full cursor-pointer flex-col overflow-hidden bg-zinc-950"
    >
      {/* Portrait background with subtle natural depth */}
      <img
        src={backgroundPhoto}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-top blur-[6px] brightness-[0.65]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/70"
      />

      <main className="relative z-10 flex min-h-[100dvh] w-full flex-1 flex-col gap-3 px-4 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-16">
        {/* Top Continuous Notification Feed */}
        <header className="mx-auto w-full max-w-[380px] shrink-0">
          <LiveNotificationFeed notificationTick={notificationTick} />
        </header>

        {/* Frosted Gray Profile & Detailed Contact Card (raised cleanly from bottom) */}
        <section className="mx-auto mt-1 mb-auto w-full max-w-[380px]">
          <div
            ref={cardPopScope}
            className="flex flex-col gap-4 rounded-[28px] border border-white/50 bg-zinc-200/90 p-5 text-zinc-900 shadow-[0_24px_70px_-12px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:p-6"
          >
            {/* Avatar + Name Header */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="relative shrink-0">
                  <img
                    src={backgroundPhoto}
                    alt={siteConfig.brand.name}
                    className="h-14 w-14 rounded-2xl object-cover object-top shadow-md ring-2 ring-black/10"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-zinc-200 bg-blue-600"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-xl font-extrabold leading-tight tracking-tight text-zinc-950">
                      {siteConfig.brand.name}
                    </h1>
                    <BadgeCheck className="h-5 w-5 shrink-0 text-blue-600" />
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-zinc-700">
                    {siteConfig.brand.role}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-blue-700">
                    {siteConfig.brand.responseTime}
                  </p>
                </div>
              </div>

              <SoundToggleButton isMuted={isMuted} onToggle={onToggleMute} />
            </div>

            {/* Detailed Info Panel */}
            <ContactDetailsPanel />

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col gap-2">
              <motion.a
                {...callProps}
                whileTap={{ scale: 0.97 }}
                className="flex min-h-[56px] w-full items-center justify-between rounded-2xl bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-2.5 text-white shadow-lg shadow-blue-900/25 transition hover:brightness-105"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                    <PhoneCall className="h-4 w-4 text-white" />
                  </span>
                  <span className="text-left">
                    <span className="block text-[15px] font-extrabold leading-tight">
                      Call Directly
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-blue-100">
                      {phoneDisplay}
                    </span>
                  </span>
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold">
                  Tap to Call
                </span>
              </motion.a>

              <button
                type="button"
                onClick={copyPhoneNumber}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-zinc-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-500 active:scale-[0.98]"
              >
                <Copy className="h-4 w-4 text-zinc-100" />
                <span>Copy Phone Number</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
