/**
 * Google Analytics 4 / Google Tag Manager event tracking helper.
 * Tracks page opens and distinct click_* events without sending any PII.
 */

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? 'G-HBED2G9VG1'

export const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-NB7ZFGF5'

type EventParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvent(eventName: string, params?: EventParams) {
  if (typeof window === 'undefined') return

  const payload: EventParams = {
    ...params,
    transport_type: 'beacon',
  }

  try {
    window.dataLayer = window.dataLayer ?? []
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload)
    } else {
      ;(function (..._args: unknown[]) {
        window.dataLayer?.push(arguments)
      })('event', eventName, payload)
    }
  } catch {
    // Never let analytics errors interrupt user actions
  }
}
