'use client'

import { SocialLinks } from '@/components/ui/SocialLinks'
import { HairlineRule } from '@/components/ui/MotionPrimitives'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'

export function Footer() {
  const year = new Date().getFullYear()
  const { t, isArabic } = useLanguage()

  const links = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.education, href: '#education' },
    { label: t.nav.contact, href: '#contact' },
  ]

  const displayName = isArabic ? t.hero.name : siteConfig.name

  return (
    <footer className="section pb-12 pt-10">
      <HairlineRule />

      <div className="flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="#home" className="inline-block">
            <span
              className={
                isArabic
                  ? 'font-arabic text-3xl font-semibold text-ivory sm:text-4xl'
                  : 'font-serif text-4xl font-normal tracking-tight text-ivory sm:text-5xl'
              }
            >
              {displayName}
            </span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">
            {t.footer.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-stone transition-colors duration-300 hover:text-ivory"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex flex-col items-start justify-between gap-6 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] tracking-wider text-stone/75">
          © {year} {displayName}. {t.footer.rights}
        </p>
        <SocialLinks location="footer" />
      </div>
    </footer>
  )
}
