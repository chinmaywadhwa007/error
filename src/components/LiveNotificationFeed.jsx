import { AnimatePresence, motion } from 'framer-motion'
import { BellRing } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'

/**
 * Frosted animated notification banner feed displaying the latest two live
 * availability alerts with a direct Call action pill.
 */
export function LiveNotificationFeed({ notificationTick = 0 }) {
  const { callProps, phoneDisplay } = useContactActions()
  const notifications = siteConfig.modal.notifications
  const visibleTicks =
    notifications.length > 0
      ? notificationTick === 0
        ? [0]
        : [notificationTick, notificationTick - 1]
      : []

  if (visibleTicks.length === 0) {
    return null
  }

  return (
    <div aria-live="polite" className="flex w-full flex-col gap-2 overflow-hidden">
      <AnimatePresence initial={false}>
        {visibleTicks.map((tick, index) => {
          const message = notifications[tick % notifications.length]
          return (
            <motion.div
              key={`live-notif-${tick}`}
              layout
              initial={{ opacity: 0, y: -18, scale: 0.96 }}
              animate={{
                opacity: index === 0 ? 1 : 0.85,
                y: 0,
                scale: index === 0 ? 1 : 0.975,
              }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ type: 'spring', damping: 24, stiffness: 340 }}
              className="flex items-center justify-between gap-2.5 rounded-2xl border border-white/80 bg-white/85 px-3.5 py-2.5 text-slate-900 shadow-lg backdrop-blur-2xl"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 ring-1 ring-blue-600/20">
                  <BellRing className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold leading-snug text-slate-900">{message}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                    Just now · {phoneDisplay}
                  </p>
                </div>
              </div>

              <a
                {...callProps}
                className="shrink-0 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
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
