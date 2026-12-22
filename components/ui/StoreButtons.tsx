'use client'

import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'

function GooglePlayIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M3.6 2.3 13.4 12 3.6 21.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1z" opacity="0.85" />
      <path d="M16.9 8.5 13.4 12l3.5 3.5 3.6-2.1c.9-.5.9-1.8 0-2.3l-3.6-2.6z" />
      <path d="M3.6 2.3c.3-.17.68-.2 1.05.02L16.9 8.5 13.4 12 3.6 2.3z" opacity="0.7" />
      <path d="M3.6 21.7 13.4 12l3.5 3.5-11.25 6.18c-.37.22-.75.19-1.05.02z" opacity="0.6" />
    </svg>
  )
}

function AppleIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="-translate-y-[1px] shrink-0">
      <path d="M16.5 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.5-.15-2.8.85-3.5.85-.7 0-1.8-.83-3-.8-1.55.02-2.98.9-3.77 2.28-1.6 2.8-.4 6.94 1.15 9.2.76 1.1 1.66 2.35 2.85 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2-1.12 2.76-2.23.87-1.27 1.22-2.5 1.24-2.56-.03-.01-2.38-.92-2.4-3.6zM14.2 5.6c.63-.77 1.06-1.83.94-2.9-.9.04-2 .6-2.65 1.37-.58.67-1.1 1.76-.96 2.8 1.01.08 2.03-.5 2.67-1.27z" />
    </svg>
  )
}

type Props = {
  playStoreUrl?: string
  appStoreUrl?: string
  projectName?: string
}

function StoreLink({
  href,
  label,
  disabledTitle,
  onClick,
  children,
}: {
  href?: string
  label: string
  disabledTitle?: string
  onClick?: () => void
  children: React.ReactNode
}) {
  const enabled = Boolean(href)
  const base =
    'group/store inline-flex items-center gap-2.5 border px-4 py-2.5 text-xs font-medium tracking-wide transition-all duration-300'

  if (!enabled) {
    return (
      <span
        aria-disabled="true"
        title={disabledTitle ?? 'Coming soon'}
        className={cn(
          base,
          'cursor-not-allowed border-ivory/10 text-stone/50'
        )}
      >
        {children}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={onClick}
      className={cn(
        base,
        'border-ivory/20 text-ivory hover:border-accent hover:bg-accent hover:text-obsidian'
      )}
    >
      {children}
      <ArrowUpRight
        size={13}
        className="opacity-60 transition-transform duration-300 group-hover/store:translate-x-0.5 group-hover/store:-translate-y-0.5 group-hover/store:opacity-100 rtl:group-hover/store:-translate-x-0.5"
      />
    </a>
  )
}

export function StoreButtons({ playStoreUrl, appStoreUrl, projectName }: Props) {
  const { t } = useLanguage()
  const sb = t.projects.storeButtons

  return (
    <div className="flex flex-wrap gap-2.5">
      <StoreLink
        href={playStoreUrl}
        label={`${sb.getItOn} ${sb.googlePlay}`}
        disabledTitle={sb.comingSoon}
        onClick={() =>
          trackEvent('click_google_play', {
            project: projectName ?? 'unknown',
          })
        }
      >
        <GooglePlayIcon />
        <span>{sb.googlePlay}</span>
      </StoreLink>
      <StoreLink
        href={appStoreUrl}
        label={`${sb.downloadOn} ${sb.appStore}`}
        disabledTitle={sb.comingSoon}
        onClick={() =>
          trackEvent('click_app_store', {
            project: projectName ?? 'unknown',
          })
        }
      >
        <AppleIcon />
        <span>{sb.appStore}</span>
      </StoreLink>
    </div>
  )
}
