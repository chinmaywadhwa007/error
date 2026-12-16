import { useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import { buildCallHref, buildEmailHref, siteConfig } from '../config/siteConfig'

/**
 * Provides Call/Email anchor props, clipboard helpers, and live green sonner
 * notification helpers for the contact page and modal.
 */
export function useContactActions() {
  const callHref = useMemo(() => buildCallHref(), [])
  const emailHref = useMemo(() => buildEmailHref(), [])

  const copyPhoneNumber = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.phoneDisplay)
      toast.success(`Copied ${siteConfig.contact.phoneDisplay}`)
    } catch {
      toast.info(`Phone: ${siteConfig.contact.phoneDisplay}`)
    }
  }, [])

  const onCallClick = useCallback(() => {
    toast.success(`Opening dialer for ${siteConfig.contact.phoneDisplay}`, {
      description: 'On desktop without a phone handler, copy the number below.',
      action: {
        label: 'Copy',
        onClick: copyPhoneNumber,
      },
    })
  }, [copyPhoneNumber])

  const showLiveNotification = useCallback(
    (tick = 0) => {
      const messages = siteConfig.modal.notifications
      if (messages.length === 0) {
        return
      }
      const index = ((tick % messages.length) + messages.length) % messages.length
      const title = messages[index]

      toast.success(title, {
        id: `live-alert-${tick}`,
        duration: 4500,
        description: `Call ${siteConfig.contact.phoneDisplay} directly — zero hold queue.`,
        action: {
          label: 'Call',
          onClick: () => {
            window.location.href = callHref
          },
        },
      })
    },
    [callHref],
  )

  const callProps = useMemo(
    () => ({
      href: callHref,
      onClick: onCallClick,
    }),
    [callHref, onCallClick],
  )

  return {
    callProps,
    emailHref,
    copyPhoneNumber,
    showLiveNotification,
    phoneDisplay: siteConfig.contact.phoneDisplay,
    emailDisplay: siteConfig.contact.email,
  }
}
