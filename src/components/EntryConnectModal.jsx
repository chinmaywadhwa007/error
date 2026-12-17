import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, useAnimate } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'
import { usePopPulse } from '../hooks/usePopPulse'
import { BottomStatusCard } from './BottomStatusCard'
import { LiveNotificationFeed } from './LiveNotificationFeed'
import { TopActionBar } from './TopActionBar'

/**
 * Compact mobile contact modal framed by a top action bar, incoming frosted
 * message banners, a clean Call/Cancel message card with multi-size popups,
 * and a bottom status card.
 */
export function EntryConnectModal({
  isOpen,
  isFrozen = false,
  notificationTick = 0,
  popTick = 0,
  onDismiss,
}) {
  const { callProps, phoneDisplay } = useContactActions()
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
                className="pointer-events-auto fixed inset-0 z-40 bg-neutral-950/30 backdrop-blur-[4px]"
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

              {/* Center Section: Minimal Call & Cancel Popup Card */}
              <div
                data-freeze-modal-content
                className="pointer-events-auto my-auto w-full max-w-[356px] py-2"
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
                    className="relative flex w-full flex-col rounded-[24px] border border-white/80 bg-white/97 p-5 text-zinc-950 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
                  >
                    <Dialog.Title className="sr-only">{siteConfig.brand.name}</Dialog.Title>

                    <Dialog.Description className="text-[15px] font-semibold leading-[1.42] text-zinc-950">
                      {siteConfig.brand.name} — {siteConfig.brand.role} is available now. Connect
                      straight to a specialist with zero hold queues or automated menus. Call{' '}
                      <a
                        {...callProps}
                        className="font-bold text-[#0b5ed7] underline-offset-2 hover:underline"
                      >
                        {phoneDisplay}
                      </a>{' '}
                      directly!
                    </Dialog.Description>

                    <div className="mt-4 flex flex-col gap-2.5">
                      <motion.a
                        {...callProps}
                        whileTap={{ scale: 0.97 }}
                        className="flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#0a66ff] px-5 text-[15px] font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        Call {phoneDisplay}
                      </motion.a>

                      <button
                        type="button"
                        onClick={handleAttemptDismiss}
                        className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-zinc-500/85 px-5 text-[15px] font-semibold text-white transition hover:bg-zinc-500 active:scale-[0.98]"
                      >
                        Cancel
                      </button>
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
