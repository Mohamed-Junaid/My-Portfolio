/**
 * Google Analytics 4 and Umami. Page views, traffic source, country and device
 * are collected automatically; trackEvent sends the custom events to both.
 * Never pass personal data (form values, emails, phone numbers) as data.
 *
 * On in production builds, off in `next dev`.
 */
export const GA_MEASUREMENT_ID =
  process.env.NODE_ENV === 'production' ? 'G-LJ898GC2YX' : ''

export const UMAMI_WEBSITE_ID =
  process.env.NODE_ENV === 'production'
    ? '479bc4dd-3d73-4efe-8c31-f5d359f1eb6b'
    : ''

// Umami ignores visits from any other host (localhost, Vercel previews).
export const UMAMI_DOMAINS = 'junaidkarimbil.in,www.junaidkarimbil.in'

type EventData = Record<string, string | number | boolean>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    umami?: { track: (eventName: string, data?: EventData) => unknown }
  }
}

export function trackEvent(eventName: string, data: EventData = {}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', eventName, data)
  window.umami?.track(eventName, data)
}
