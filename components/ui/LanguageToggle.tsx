'use client'

import { useLanguage } from '@/context/LanguageContext'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'

type LanguageToggleProps = {
  className?: string
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { locale, setLocale } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={cn(
        'inline-flex items-center gap-1 font-mono text-[11px] tracking-wider',
        className
      )}
    >
      <button
        type="button"
        onClick={() => {
          setLocale('en')
          trackEvent('click_language_en')
        }}
        aria-pressed={locale === 'en'}
        aria-label="Switch to English"
        className={cn(
          'px-1.5 py-0.5 transition-colors duration-200',
          locale === 'en' ? 'text-accent font-semibold' : 'text-stone hover:text-ivory'
        )}
      >
        EN
      </button>
      <span aria-hidden className="text-ivory/35">/</span>
      <button
        type="button"
        onClick={() => {
          setLocale('ar')
          trackEvent('click_language_ar')
        }}
        aria-pressed={locale === 'ar'}
        aria-label="التبديل إلى العربية"
        className={cn(
          'px-1.5 py-0.5 font-arabic text-xs transition-colors duration-200',
          locale === 'ar' ? 'text-accent font-semibold' : 'text-stone hover:text-ivory'
        )}
      >
        عربي
      </button>
    </div>
  )
}
