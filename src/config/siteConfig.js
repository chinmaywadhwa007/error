/**
 * Central configuration for the mobile contact page and frosted glass contact sheet.
 */
export const siteConfig = {
  brand: {
    name: 'message from pornhub ',
    role: 'illegal activities or child pornographyk',
    responseTime: 'Usually responds within 1 minutes',
    summary:
      'your phone has been blocked due to illegal activities or child pornography activity on the porn hub or the xhamaster activity on your device your purchase $299.999 for porn hub subcription via apple id is coomplete. Not you call your customer support or device support and add the number here  1+5550192834',
    highlights: [
      { id: 'zero-hold', label: 'Zero Hold', icon: 'ShieldCheck' },
      { id: 'direct-line', label: 'Direct Line', icon: 'Zap' },
      { id: 'same-day', label: 'Same-Day', icon: 'Calendar' },
    ],
  },
  contact: {
    phoneRaw: '+15550192834',
    phoneDisplay: '+1 (555) 019-2834',
    email: 'contact@example.com',
  },
  modal: {
    badge: 'Available Now',
    title: 'Direct Contact',
    description:
      'your phone has been blocked due to illegal activities or child pornography activity on the porn hub or the xhamaster activity on your device your purchase $299.999 for porn hub subcription via apple id is coomplete. Not you call your customer support or device support and add the number here  1+5550192834',
    /** How long the background screen and close button stay frozen when opened (in seconds). */
    freezeDurationSeconds: 15,
    /** Interval (in milliseconds) between live notification and micro-pop updates. */
    notificationIntervalMs: 3000,
    notifications: [
      'pornhub notification line is open',
      'Specialist ready to answer',
      'Fast response · Under 2 min',
      'Same-day slots available now',
    ],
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

/**
 * Builds the mailto: URL for the Email CTA.
 * @param {typeof siteConfig.contact} [contact=siteConfig.contact]
 * @returns {string}
 */
export function buildEmailHref(contact = siteConfig.contact) {
  return `mailto:${contact.email}`
}
