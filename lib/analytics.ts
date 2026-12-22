/**
 * Umami analytics. Page views, traffic source, country and device are
 * collected automatically; trackEvent adds the custom click events.
 * Never pass personal data (form values, emails, phone numbers) as data.
 *
 * On in production builds, off in `next dev`.
 */
export const UMAMI_WEBSITE_ID =
  process.env.NODE_ENV === 'production'
    ? '479bc4dd-3d73-4efe-8c31-f5d359f1eb6b'
    : ''

// Umami ignores visits from any other host (localhost, Vercel previews).
export const UMAMI_DOMAINS = 'junaidkarimbil.in,www.junaidkarimbil.in'

type EventData = Record<string, string | number | boolean>

declare global {
  interface Window {
    umami?: { track: (eventName: string, data?: EventData) => unknown }
  }
}

export function trackEvent(eventName: string, data: EventData = {}) {
  if (typeof window === 'undefined') return
  window.umami?.track(eventName, data)
}
