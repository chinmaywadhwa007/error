/**
 * Central configuration for the blurred background, call target,
 * and popup freeze behavior.
 */
export const siteConfig = {
  contact: {
    phoneRaw: '+15550192834',
    phoneDisplay: '+1 (555) 019-2834',
  },
  popup: {
    /** How long the background screen and dismiss controls stay frozen once opened (in seconds). */
    freezeDurationSeconds: 15,
    /** Set to true to automatically dismiss the modal once the freeze countdown finishes. */
    autoCloseAfterUnfreeze: false,
    badge: 'Online Now · Fast Reply',
    title: 'Connect With Us',
    description: 'Tap Call below to speak directly with our team.',
  },
}

/**
 * Builds the tel: URL for the Call CTA.
 * @param {typeof siteConfig.contact} [contact=siteConfig.contact]
 * @returns {string}
 */
export function buildCallHref(contact = siteConfig.contact) {
  return `tel:${contact.phoneRaw}`
}
