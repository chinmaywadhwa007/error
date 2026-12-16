import { useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import { buildCallHref, buildEmailHref, siteConfig } from '../config/siteConfig'

/**
 * Provides Call/Email anchor props and clipboard/action feedback helpers
 * for the contact page, message banner, and modal.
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
    phoneDisplay: siteConfig.contact.phoneDisplay,
    emailDisplay: siteConfig.contact.email,
  }
}
