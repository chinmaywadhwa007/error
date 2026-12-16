/**
 * Central configuration for the mobile contact page and frosted glass contact sheet.
 */
export const siteConfig = {
  brand: {
    name: 'Direct Contact',
    role: 'Personal & Priority Desk',
    subtitle: 'Available Mon–Sat, 9:00 AM – 7:00 PM',
    location: 'Local & Remote Consultations',
    responseTime: 'Usually responds within 2 minutes',
    summary:
      'Reach a specialist directly for inquiries, quotes, and same-day scheduling — no bots or hold queues.',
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
      'Reach a specialist directly for inquiries, quotes, and same-day scheduling — no bots or hold queues.',
    /** How long the background screen and close button stay frozen when opened (in seconds). */
    freezeDurationSeconds: 15,
    /** Interval (in milliseconds) between live notification and micro-pop updates. */
    notificationIntervalMs: 3500,
    notifications: [
      'Direct support line is open',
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
