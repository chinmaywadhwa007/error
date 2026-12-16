/**
 * Central configuration for the mobile contact page and quick-contact modal.
 */
export const siteConfig = {
  brand: {
    name: 'Direct Contact',
    role: 'Personal & Priority Desk',
    subtitle: 'Available Mon–Sat · 9:00 AM – 7:00 PM',
    location: 'Local & Remote Consultations',
    responseTime: 'Usually responds within 2 minutes',
    summary:
      'Connect directly with a real representative for inquiries, scheduling, and instant assistance—no bots or automated hold queues.',
    highlights: ['Zero Hold Time', 'Direct Line', 'Same-Day Help'],
  },
  contact: {
    phoneRaw: '+15550192834',
    phoneDisplay: '+1 (555) 019-2834',
    email: 'contact@example.com',
  },
  modal: {
    badge: 'Available Now',
    title: 'Get in Touch',
    description:
      'Tap Call Now to speak directly with us, or close this dialog to view full contact details.',
    notificationIntervalMs: 2200,
    notifications: [
      'Direct line open · Mon–Sat 9:00 AM – 7:00 PM',
      'Tap Call Now to connect immediately',
      'Fast personal response — zero automated menus',
      'Tap Cancel or X anytime to return to contact info',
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
