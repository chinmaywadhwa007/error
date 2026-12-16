import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, PhoneCall } from 'lucide-react'
import backgroundPhoto from '../assets/background.jpg'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'
import { usePopPulse } from '../hooks/usePopPulse'
import { ContactDetailsPanel } from './ContactDetailsPanel'
import { LiveNotificationFeed } from './LiveNotificationFeed'
import { SoundToggleButton } from './SoundToggleButton'

/**
 * Full-screen, dismissible mobile contact modal featuring continuous live
 * status notifications, detailed contact info, a direct Call CTA, and active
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
  const modalPopScope = usePopPulse(notificationTick, isOpen)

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
                className="fixed inset-0 z-40 bg-black/55 backdrop-blur-2xl"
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
                className="flex h-full min-h-[100dvh] w-full flex-col overflow-y-auto px-4 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-16"
              >
                <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col gap-3">
                  {/* Continuous Live Notification Feed */}
                  <LiveNotificationFeed notificationTick={notificationTick} />

                  {/* Detailed Center Frosted Gray Card (raised cleanly from bottom) */}
                  <div
                    ref={modalPopScope}
                    className="mt-1 mb-auto flex flex-col gap-4 rounded-[28px] border border-white/50 bg-zinc-200/90 p-5 text-zinc-900 shadow-[0_24px_70px_-12px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <img
                          src={backgroundPhoto}
                          alt={siteConfig.brand.name}
                          className="h-14 w-14 shrink-0 rounded-2xl object-cover object-top ring-2 ring-black/10"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <Dialog.Title className="text-xl font-extrabold leading-tight tracking-tight text-zinc-950">
                              {siteConfig.modal.title}
                            </Dialog.Title>
                            <BadgeCheck className="h-5 w-5 shrink-0 text-blue-600" />
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-blue-700">
                            {siteConfig.brand.responseTime}
                          </p>
                        </div>
                      </div>

                      <SoundToggleButton isMuted={isMuted} onToggle={onToggleMute} />
                    </div>

                    <Dialog.Description className="sr-only">
                      {siteConfig.modal.description}
                    </Dialog.Description>

                    <ContactDetailsPanel summaryText={siteConfig.modal.description} />

                    <div className="flex flex-col gap-2">
                      <motion.a
                        {...callProps}
                        whileTap={{ scale: 0.97 }}
                        className="flex min-h-[56px] w-full items-center justify-between rounded-2xl bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-2.5 text-white shadow-lg shadow-blue-900/25 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                            <PhoneCall className="h-4 w-4 text-white" />
                          </span>
                          <span className="text-left">
                            <span className="block text-[15px] font-extrabold leading-tight">
                              Call Now
                            </span>
                            <span className="mt-0.5 block text-xs font-semibold text-blue-100">
                              {phoneDisplay}
                            </span>
                          </span>
                        </span>
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold">
                          Direct
                        </span>
                      </motion.a>

                      <button
                        type="button"
                        onClick={onDismiss}
                        className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-2xl bg-zinc-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-500 active:scale-[0.98]"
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
