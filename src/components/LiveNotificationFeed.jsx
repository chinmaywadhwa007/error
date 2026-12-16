import { AnimatePresence, motion } from 'framer-motion'
import { BellRing } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'

/**
 * Shared animated feed displaying the two latest live availability notifications
 * with a direct Call action pill.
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
    <div aria-live="polite" className="flex flex-col gap-2 overflow-hidden">
      <AnimatePresence initial={false}>
        {visibleTicks.map((tick, index) => {
          const message = notifications[tick % notifications.length]
          return (
            <motion.div
              key={`live-notif-${tick}`}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{
                opacity: index === 0 ? 1 : 0.84,
                y: 0,
                scale: index === 0 ? 1 : 0.97,
              }}
              exit={{ opacity: 0, y: -12, scale: 0.95 }}
              transition={{ type: 'spring', damping: 24, stiffness: 340 }}
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-slate-900/90 px-4 py-3 text-white shadow-xl backdrop-blur-xl"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/35">
                  <BellRing className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold leading-snug text-white">
                    {message}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-300">
                    Just now · {phoneDisplay}
                  </p>
                </div>
              </div>

              <a
                {...callProps}
                className="shrink-0 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 active:scale-95"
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
