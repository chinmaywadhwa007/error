import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, useAnimate } from 'framer-motion'
import { PhoneCall } from 'lucide-react'
import { useEffect } from 'react'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'

/**
 * Mobile popup modal featuring a Call CTA, silent screen freeze,
 * and automatic periodic pop/bounce animations while active.
 */
export function EntryConnectModal({ isOpen, isFrozen, cycleId, popTick, onDismiss }) {
  const { callProps, phoneDisplay } = useContactActions()
  const [popScope, animatePop] = useAnimate()

  useEffect(() => {
    if (!isOpen || popTick <= 0 || !popScope.current) {
      return
    }
    animatePop(
      popScope.current,
      {
        y: [22, -6, 0],
        scale: [0.88, 1.04, 1],
        opacity: [0.85, 1, 1],
      },
      { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
    )
  }, [isOpen, popTick, popScope, animatePop])

  const triggerLockedNudge = () => {
    if (popScope.current) {
      animatePop(popScope.current, { x: [0, -7, 7, -4, 4, 0] }, { duration: 0.32 })
    }
  }

  const handleAttemptDismiss = (event) => {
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
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-xl"
              />
            </Dialog.Overlay>

            <Dialog.Content
              forceMount
              onEscapeKeyDown={handleAttemptDismiss}
              onPointerDownOutside={handleAttemptDismiss}
              onInteractOutside={handleAttemptDismiss}
              className="fixed inset-0 z-50 flex items-end justify-center p-3 pb-safe pointer-events-none sm:items-center sm:p-5 focus:outline-none"
            >
              <motion.div
                key={`modal-card-${cycleId}`}
                data-freeze-modal-content
                initial={{ opacity: 0, y: 36, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96 }}
                transition={{ type: 'spring', damping: 24, stiffness: 320 }}
                className="pointer-events-auto relative w-full max-w-[396px]"
              >
                <div
                  ref={popScope}
                  className="relative w-full overflow-hidden rounded-[28px] border border-white/25 bg-white shadow-[0_24px_70px_-12px_rgba(15,23,42,0.6)]"
                >
                  <div className="p-5 sm:p-6">
                    {/* Live status badge */}
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-700">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      {siteConfig.popup.badge}
                    </div>

                    {/* Headline & description */}
                    <div className="mt-4">
                      <Dialog.Title className="text-[22px] font-extrabold leading-tight tracking-tight text-slate-900">
                        {siteConfig.popup.title}
                      </Dialog.Title>

                      <Dialog.Description className="mt-2 text-sm leading-relaxed text-slate-600">
                        {siteConfig.popup.description}
                      </Dialog.Description>
                    </div>

                    {/* Primary CTA Button: Call */}
                    <div className="mt-5">
                      <motion.a
                        {...callProps}
                        whileTap={{ scale: 0.97 }}
                        className="group relative flex min-h-[58px] w-full items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-white shadow-lg shadow-emerald-600/25 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                      >
                        <span className="flex items-center gap-3.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/25">
                            <PhoneCall className="h-5 w-5" />
                          </span>
                          <span className="text-left">
                            <span className="block text-[15px] font-bold leading-tight">
                              Call Now
                            </span>
                            <span className="mt-0.5 block text-xs font-medium text-emerald-50/90">
                              {phoneDisplay}
                            </span>
                          </span>
                        </span>
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold tracking-wide">
                          Direct
                        </span>
                      </motion.a>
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
