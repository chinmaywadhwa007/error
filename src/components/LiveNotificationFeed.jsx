import { AnimatePresence, motion } from 'framer-motion'
import { BellRing } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'

/**
 * Fixed-height stacked notification banner feed showing the two latest live
 * alerts with smooth top slide-in transitions and zero vertical layout shift.
 */
export function LiveNotificationFeed({ notificationTick = 0 }) {
  const { callProps, phoneDisplay } = useContactActions()
  const notifications = siteConfig.modal.notifications

  if (notifications.length === 0) {
    return null
  }

  const visibleIds = [notificationTick, notificationTick - 1]

  return (
    <div aria-live="polite" className="relative h-[118px] w-full shrink-0 overflow-hidden">
      <AnimatePresence initial={false}>
        {visibleIds.map((id, slotIndex) => {
          const index = ((id % notifications.length) + notifications.length) % notifications.length
          const message = notifications[index]
          const isLatest = slotIndex === 0

          return (
            <motion.div
              key={`live-notif-${id}`}
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{
                opacity: isLatest ? 1 : 0.86,
                y: isLatest ? 2 : 60,
                scale: isLatest ? 1 : 0.975,
              }}
              exit={{ opacity: 0, y: 78, scale: 0.94 }}
              transition={{ type: 'spring', damping: 25, stiffness: 330 }}
              style={{ zIndex: isLatest ? 20 : 10 }}
              className="absolute inset-x-0 top-0 flex h-[54px] items-center justify-between gap-2.5 rounded-2xl border border-white/85 bg-white/90 px-3.5 text-slate-900 shadow-md backdrop-blur-2xl"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 ring-1 ring-blue-600/20">
                  <BellRing className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold leading-snug text-slate-900">
                    {message}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    Just now · {phoneDisplay}
                  </p>
                </div>
              </div>

              <a
                {...callProps}
                className="shrink-0 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
              >
                Call
              </a>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
