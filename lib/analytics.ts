/**
 * Google Analytics 4. Page views, traffic source and country are collected
 * automatically by gtag.js; trackEvent adds the custom click events.
 * Never pass personal data (form values, emails, phone numbers) as params.
 *
 * On in production builds, off in `next dev`. NEXT_PUBLIC_GA_ID overrides the
 * ID at build time; setting it to an empty value turns analytics off.
 */
const DEFAULT_GA_ID =
  process.env.NODE_ENV === 'production' ? 'G-MVMJXKC1YJ' : ''

export const GA_MEASUREMENT_ID = (
  process.env.NEXT_PUBLIC_GA_ID ?? DEFAULT_GA_ID
).trim()

type EventParams = Record<string, string | number | boolean>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', eventName, params)
}
