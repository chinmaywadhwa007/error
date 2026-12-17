import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, PhoneCall } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'

const MESSAGE_SCALES = [1, 0.95, 1.03, 0.97]

/**
 * Frosted neutral-gray message notification banner that pops in smoothly
 * on both automatic intervals and screen taps without shifting layout height.
 */
export function LiveNotificationFeed({ notificationTick = 0 }) {
  const { callProps, phoneDisplay } = useContactActions()
  const notifications = siteConfig.modal.notifications

  if (notifications.length === 0) {
    return null
  }

  const visibleIds = [notificationTick, notificationTick - 1]

  return (
    <div aria-live="polite" className="relative h-[96px] w-full shrink-0">
      <AnimatePresence initial={false}>
        {visibleIds.map((id, slotIndex) => {
          const index = ((id % notifications.length) + notifications.length) % notifications.length
          const scaleIndex =
            ((id % MESSAGE_SCALES.length) + MESSAGE_SCALES.length) % MESSAGE_SCALES.length
          const message = notifications[index]
          const isLatest = slotIndex === 0
          const activeScale = MESSAGE_SCALES[scaleIndex]

          return (
            <motion.div
              key={`live-msg-${id}`}
              initial={{ opacity: 0, y: -34, scale: 0.76 }}
              animate={{
                opacity: isLatest ? 1 : 0.65,
                y: isLatest ? 0 : 12,
                scale: isLatest ? activeScale : 0.9,
              }}
              exit={{ opacity: 0, y: 24, scale: 0.82 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22, mass: 0.85 }}
              style={{ zIndex: isLatest ? 20 : 10 }}
              className="absolute inset-x-0 top-0 flex h-[86px] flex-col justify-between rounded-[20px] border border-white/55 bg-zinc-200/92 px-3.5 py-2.5 text-zinc-900 shadow-[0_16px_38px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
            >
              {/* Header row: green message badge, desk label, timestamp */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-[5px] bg-emerald-500 text-white shadow-xs">
                    <MessageCircle className="h-2.5 w-2.5 fill-white" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-700">
                    Direct Desk
                  </span>
                </div>
                <span className="text-[11px] font-medium text-zinc-600">now</span>
              </div>

              {/* Message body + right dark call action pill */}
              <div className="flex items-center justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold leading-tight text-zinc-950">
                    {message}
                  </p>
                  <p className="mt-0.5 truncate text-[11.5px] leading-snug text-zinc-800">
                    Ready now ·{' '}
                    <a
                      {...callProps}
                      className="font-semibold text-blue-600 underline-offset-2 hover:underline"
                    >
                      {phoneDisplay}
                    </a>
                  </p>
                </div>

                <a
                  {...callProps}
                  className="flex shrink-0 items-center gap-1 rounded-lg bg-zinc-950 px-2.5 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-zinc-800 active:scale-95"
                >
                  <PhoneCall className="h-3 w-3" />
                  <span>Call</span>
                </a>
              </div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
