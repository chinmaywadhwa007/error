import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, PhoneCall, X } from 'lucide-react'
import backgroundPhoto from '../assets/background.jpg'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'
import { LiveNotificationFeed } from './LiveNotificationFeed'
import { SoundToggleButton } from './SoundToggleButton'

/**
 * Full-screen, dismissible mobile contact modal featuring continuous live
 * status notifications, a crisp avatar card, a direct Call CTA, and active
 * Close/Cancel controls.
 */
export function EntryConnectModal({
  isOpen,
  notificationTick = 0,
  isMuted = false,
  onToggleMute,
  onDismiss,
}) {
  const { callProps, phoneDisplay } = useContactActions()

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onDismiss()
        }
      }}
    >
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-2xl"
              />
            </Dialog.Overlay>

            <Dialog.Content
              forceMount
              onPointerDownOutside={(event) => {
                const target = event.target
                if (target instanceof Element && target.closest('[data-sonner-toaster]')) {
                  event.preventDefault()
                }
              }}
              className="fixed inset-0 z-50 h-[100dvh] w-full focus:outline-none"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                className="flex h-full min-h-[100dvh] w-full flex-col overflow-y-auto px-3 pt-4 pb-safe sm:px-6 sm:py-6"
              >
                <div className="mx-auto flex w-full max-w-[540px] flex-1 flex-col justify-between gap-4">
                  {/* Top Bar: Availability & Active Close Button */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xl">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      </span>
                      <span>{siteConfig.modal.badge}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <SoundToggleButton isMuted={isMuted} onToggle={onToggleMute} />

                      <button
                        type="button"
                        onClick={onDismiss}
                        aria-label="Close contact dialog"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white backdrop-blur-xl transition hover:bg-slate-800 active:scale-95"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Continuous Live Notification Feed */}
                  <LiveNotificationFeed notificationTick={notificationTick} />

                  {/* Center Glass Card: Avatar + Title + CTA Buttons */}
                  <div className="my-auto flex min-h-[420px] flex-col justify-between rounded-[36px] border border-white/20 bg-slate-950/70 p-7 text-white shadow-[0_28px_80px_-12px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:min-h-[470px] sm:p-9">
                    <div>
                      <div className="flex items-center gap-5">
                        <img
                          src={backgroundPhoto}
                          alt={siteConfig.brand.name}
                          className="h-20 w-20 shrink-0 rounded-3xl object-cover object-top ring-2 ring-white/25 sm:h-24 sm:w-24"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <Dialog.Title className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                              {siteConfig.modal.title}
                            </Dialog.Title>
                            <BadgeCheck className="h-6 w-6 text-emerald-400" />
                          </div>
                          <p className="mt-1 text-sm font-medium text-emerald-300">
                            {siteConfig.brand.responseTime}
                          </p>
                        </div>
                      </div>

                      <Dialog.Description className="mt-5 text-base leading-relaxed text-slate-200">
                        {siteConfig.modal.description}
                      </Dialog.Description>
                    </div>

                    <div className="mt-7 flex flex-col gap-3">
                      <motion.a
                        {...callProps}
                        whileTap={{ scale: 0.97 }}
                        className="flex min-h-[76px] w-full items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-4 text-slate-950 shadow-xl shadow-emerald-950/40 ring-1 ring-inset ring-white/30 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                      >
                        <span className="flex items-center gap-4">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950/15">
                            <PhoneCall className="h-6 w-6 text-slate-950" />
                          </span>
                          <span className="text-left">
                            <span className="block text-[18px] font-extrabold leading-tight">
                              Call Now
                            </span>
                            <span className="mt-1 block text-sm font-bold text-slate-900/80">
                              {phoneDisplay}
                            </span>
                          </span>
                        </span>
                        <span className="rounded-full bg-slate-950/15 px-3.5 py-1.5 text-xs font-bold">
                          Direct
                        </span>
                      </motion.a>

                      <button
                        type="button"
                        onClick={onDismiss}
                        className="flex min-h-[56px] w-full cursor-pointer items-center justify-center rounded-2xl border border-white/15 bg-white/8 px-5 text-base font-semibold text-white transition hover:bg-white/15 active:scale-[0.98]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
