/**
 * Central configuration for the blurred background, call target,
 * and popup freeze / continuous pop behavior.
 */
export const siteConfig = {
  contact: {
    phoneRaw: '+15550192834',
    phoneDisplay: '+1 (555) 019-2834',
  },
  popup: {
    /** How long the popup stays strictly locked against outside dismissal (in seconds). */
    freezeDurationSeconds: 15,
    /** How long the popup automatically pops/bounces repeatedly on screen (in seconds). */
    continuousPopSeconds: 30,
    /** Interval (in milliseconds) between automatic pop animations. */
    popIntervalMs: 2000,
    /**
     * How long (in seconds, after the freeze ends) the popup automatically pops
     * back open if the user taps outside to close it.
     */
    reopenWindowSeconds: 30,
    /** Delay (in milliseconds) before popping back open after dismissal. */
    reopenDelayMs: 650,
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
