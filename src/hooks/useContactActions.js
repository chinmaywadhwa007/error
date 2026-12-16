import { useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import { buildCallHref, siteConfig } from '../config/siteConfig'

/**
 * Provides Call anchor props and clipboard/toast helpers for the contact page and modal.
 */
export function useContactActions() {
  const callHref = useMemo(() => buildCallHref(), [])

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
    copyPhoneNumber,
    phoneDisplay: siteConfig.contact.phoneDisplay,
  }
}
