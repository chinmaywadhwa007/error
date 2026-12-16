import { motion } from 'framer-motion'
import { BadgeCheck, Clock, Copy, MapPin, PhoneCall } from 'lucide-react'
import backgroundPhoto from '../assets/background.jpg'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'
import { LiveNotificationFeed } from './LiveNotificationFeed'
import { SoundToggleButton } from './SoundToggleButton'

/**
 * Full-screen mobile contact view with continuous top notification feed and
 * crisp glassmorphic profile card layered over the portrait background.
 */
export function ContactPage({
  isModalOpen,
  notificationTick = 0,
  isMuted = false,
  onToggleMute,
  onOpenModal,
}) {
  const { callProps, copyPhoneNumber, phoneDisplay } = useContactActions()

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
      className="relative flex min-h-[100dvh] w-full cursor-pointer flex-col overflow-hidden bg-slate-950"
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/35 to-slate-950/85"
      />

      <main className="relative z-10 flex min-h-[100dvh] w-full flex-1 flex-col justify-between px-3 pt-4 pb-safe sm:px-6 sm:py-6">
        {/* Top Continuous Notification Feed */}
        <header className="mx-auto w-full max-w-[540px]">
          <LiveNotificationFeed notificationTick={notificationTick} />
        </header>

        {/* Enlarged Glass Profile & Contact Card */}
        <section className="mx-auto my-auto w-full max-w-[540px] py-3">
          <div className="flex min-h-[480px] flex-col justify-between rounded-[36px] border border-white/20 bg-slate-950/60 p-7 text-white shadow-[0_28px_80px_-12px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:min-h-[540px] sm:p-9">
            {/* Avatar + Name Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-5">
                <div className="relative shrink-0">
                  <img
                    src={backgroundPhoto}
                    alt={siteConfig.brand.name}
                    className="h-20 w-20 rounded-3xl object-cover object-top shadow-md ring-2 ring-white/25 sm:h-24 sm:w-24"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-slate-950 bg-emerald-400"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="truncate text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      {siteConfig.brand.name}
                    </h1>
                    <BadgeCheck className="h-6 w-6 shrink-0 text-emerald-400" />
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-300">
                    {siteConfig.brand.role}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-emerald-300">
                    {siteConfig.brand.responseTime}
                  </p>
                </div>
              </div>

              <SoundToggleButton isMuted={isMuted} onToggle={onToggleMute} />
            </div>

            {/* Structured Info Panel */}
            <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-1.5">
              <div className="flex items-center gap-3.5 py-3.5 text-sm font-medium text-slate-200">
                <Clock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{siteConfig.brand.subtitle}</span>
              </div>
              <div className="flex items-center gap-3.5 py-3.5 text-sm font-medium text-slate-200">
                <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{siteConfig.brand.location}</span>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col gap-3">
              <motion.a
                {...callProps}
                whileTap={{ scale: 0.97 }}
                className="flex min-h-[76px] w-full items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-4 text-slate-950 shadow-xl shadow-emerald-950/40 ring-1 ring-inset ring-white/30 transition hover:brightness-105"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950/15">
                    <PhoneCall className="h-6 w-6 text-slate-950" />
                  </span>
                  <span className="text-left">
                    <span className="block text-[18px] font-extrabold leading-tight">
                      Call Directly
                    </span>
                    <span className="mt-1 block text-sm font-bold text-slate-900/80">
                      {phoneDisplay}
                    </span>
                  </span>
                </span>
                <span className="rounded-full bg-slate-950/15 px-3 py-1.5 text-xs font-bold">
                  Tap to Call
                </span>
              </motion.a>

              <button
                type="button"
                onClick={copyPhoneNumber}
                className="flex min-h-[58px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/8 px-5 text-base font-semibold text-white transition hover:bg-white/15 active:scale-[0.98]"
              >
                <Copy className="h-5 w-5 text-slate-300" />
                <span>Copy Phone Number</span>
              </button>
            </div>
          </div>
        </section>

        <div aria-hidden="true" className="h-2" />
      </main>
    </div>
  )
}
