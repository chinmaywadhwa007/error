import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, useAnimate } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, Copy, Mail, PhoneCall, Zap } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'
import { usePopPulse } from '../hooks/usePopPulse'
import { BottomStatusCard } from './BottomStatusCard'
import { ContactDetailsPanel } from './ContactDetailsPanel'
import { LiveNotificationFeed } from './LiveNotificationFeed'
import { TopActionBar } from './TopActionBar'

/**
 * Compact frosted glass mobile contact sheet framed by a top action bar,
 * incoming frosted message notifications, multi-size popups, and a bottom status card.
 */
export function EntryConnectModal({
  isOpen,
  isFrozen = false,
  notificationTick = 0,
  popTick = 0,
  onDismiss,
}) {
  const { callProps, emailHref, copyPhoneNumber, phoneDisplay } = useContactActions()
  const cardPopScope = usePopPulse(popTick, isOpen)
  const [nudgeScope, animateNudge] = useAnimate()

  const triggerLockedNudge = () => {
    if (nudgeScope.current) {
      animateNudge(nudgeScope.current, { x: [0, -6, 6, -4, 4, 0] }, { duration: 0.3 })
    }
  }

  const handleAttemptDismiss = (event) => {
    const target = event?.target
    if (target instanceof Element && target.closest('[data-sonner-toaster]')) {
      event?.preventDefault?.()
      return
    }
    if (isFrozen) {
      event?.preventDefault?.()
      triggerLockedNudge()
      return
    }
    onDismiss()
  }

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          handleAttemptDismiss()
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
                className="pointer-events-auto fixed inset-0 z-40 bg-neutral-950/45 backdrop-blur-lg"
              />
            </Dialog.Overlay>

            <Dialog.Content
              forceMount
              onEscapeKeyDown={handleAttemptDismiss}
              onPointerDownOutside={handleAttemptDismiss}
              onInteractOutside={handleAttemptDismiss}
              className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-x-hidden overflow-y-auto px-3 pt-1.5 pb-2.5 pb-safe pointer-events-none sm:px-5 sm:py-4 focus:outline-none"
            >
              {/* Top Section: Frosted Action Bar + Incoming Message Notification */}
              <div
                data-freeze-modal-content
                className="pointer-events-auto flex w-full max-w-[368px] shrink-0 flex-col gap-1.5"
              >
                <TopActionBar onDismiss={handleAttemptDismiss} />
                <LiveNotificationFeed notificationTick={notificationTick} />
              </div>

              {/* Center Section: Direct Contact Sheet with Continuous Varied Sizes */}
              <div
                data-freeze-modal-content
                className="pointer-events-auto my-auto w-full max-w-[368px] py-1.5"
              >
                <motion.div
                  ref={nudgeScope}
                  initial={{ opacity: 0, y: 22, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.96 }}
                  transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                >
                  <div
                    ref={cardPopScope}
                    className="relative flex w-full flex-col gap-2.5 overflow-hidden rounded-[26px] border border-white/90 bg-gradient-to-b from-white/96 via-zinc-50/95 to-zinc-100/95 p-3.5 text-zinc-900 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-4"
                  >
                    {/* Header: Title, Verified Check, Subtitle & Response Pill */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Dialog.Title className="text-[19px] font-extrabold leading-tight tracking-tight text-slate-950">
                          {siteConfig.brand.name}
                        </Dialog.Title>
                        <BadgeCheck className="h-5 w-5 shrink-0 fill-blue-600 text-white" />
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-slate-600">
                        {siteConfig.brand.role}
                      </p>
                      <div className="mt-1 inline-flex items-center gap-1 rounded-full border border-emerald-200/90 bg-emerald-100/90 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-950">
                        <Zap className="h-3 w-3 fill-emerald-500 text-emerald-500" />
                        <span>{siteConfig.brand.responseTime}</span>
                      </div>
                    </div>

                    <Dialog.Description className="sr-only">
                      {siteConfig.modal.description}
                    </Dialog.Description>

                    {/* Highlight Pills & Info Box */}
                    <ContactDetailsPanel />

                    {/* Glossy Blue Primary CTA & Frosted Secondary Pair */}
                    <div className="flex flex-col gap-1.5">
                      <motion.a
                        {...callProps}
                        whileTap={{ scale: 0.97 }}
                        className="flex min-h-[52px] w-full items-center justify-between rounded-2xl bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 px-3.5 py-2 text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.55)] ring-1 ring-inset ring-white/40 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
                            <PhoneCall className="h-4 w-4 text-white" />
                          </span>
                          <span className="text-left">
                            <span className="block text-[15px] font-bold leading-tight">
                              Call Directly
                            </span>
                            <span className="mt-0.5 block text-xs font-medium text-blue-100">
                              {phoneDisplay}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-blue-100" />
                      </motion.a>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={copyPhoneNumber}
                          className="flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/95 bg-white/80 px-3 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-white active:scale-[0.98]"
                        >
                          <Copy className="h-3.5 w-3.5 text-slate-600" />
                          <span>Copy Number</span>
                        </button>

                        <a
                          href={emailHref}
                          className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-white/95 bg-white/80 px-3 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-white active:scale-[0.98]"
                        >
                          <Mail className="h-3.5 w-3.5 text-slate-600" />
                          <span>Email Desk</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Section: Frosted Status Card */}
              <div
                data-freeze-modal-content
                className="pointer-events-auto w-full max-w-[368px] shrink-0"
              >
                <BottomStatusCard />
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
