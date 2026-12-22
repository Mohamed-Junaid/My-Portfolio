'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, Download } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { HeroPhoto } from '@/components/ui/HeroPhoto'
import { EDITORIAL_EASE, Magnetic, TextMaskReveal } from '@/components/ui/MotionPrimitives'
import { useProfileImage } from '@/lib/useProfileImage'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'
import { trackEvent } from '@/lib/analytics'

export function Hero() {
  const { t, isArabic } = useLanguage()
  const showPhoto = useProfileImage()

  const nameParts = t.hero.name.trim().split(' ')
  const firstName = nameParts[0] ?? t.hero.name
  const lastName = nameParts.slice(1).join(' ')

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-12 pt-24"
    >
      {/* Desktop studio portrait with scroll-linked parallax */}
      <HeroPhoto />

      {/* Main content */}
      <div className="section relative z-10 my-auto py-12 lg:py-20">
        <div className="max-w-2xl lg:max-w-[60%]">
          {/* Mobile editorial portrait */}
          {showPhoto && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EDITORIAL_EASE }}
              className="mb-8 flex items-center gap-4 lg:hidden"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-accent/35">
                <Image
                  src={siteConfig.profile.image}
                  alt={t.hero.name}
                  fill
                  priority
                  quality={95}
                  sizes="64px"
                  className="object-cover object-[center_14%]"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {t.hero.availableBadge}
                </p>
                <p className="mt-1 text-xs text-stone">{t.hero.location}</p>
              </div>
            </motion.div>
          )}

          {/* Subtle status metadata — no puffy pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
            className="mb-7 hidden items-center gap-3 lg:flex"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              {t.hero.availableBadge}
            </span>
            <span aria-hidden className="h-px w-8 bg-ivory/20" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
              {t.hero.location}
            </span>
          </motion.div>

          {/* Editorial display headline */}
          <h1
            className={
              isArabic
                ? 'font-arabic text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[1.08] tracking-tight text-ivory'
                : 'font-serif text-[clamp(3.2rem,7vw,6.2rem)] font-normal leading-[0.98] tracking-[-0.02em] text-ivory'
            }
          >
            <TextMaskReveal immediate delay={0.52}>
              {firstName}
            </TextMaskReveal>
            {lastName && (
              <TextMaskReveal immediate delay={0.62}>
                <span className="text-accent-soft">{lastName}</span>
              </TextMaskReveal>
            )}
          </h1>

          {/* Role line */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.76, ease: EDITORIAL_EASE }}
            className="mt-6 text-lg font-medium tracking-wide text-ivory/90 sm:text-xl"
          >
            {t.hero.role}
          </motion.p>

          {/* Bio lead */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.86, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-xl text-pretty text-[15px] leading-[1.75] text-stone sm:text-base"
          >
            {t.hero.description}
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.96, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <ButtonLink
                href="#projects"
                variant="primary"
                onClick={() => trackEvent('click_view_projects', { location: 'hero' })}
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5"
                />
              </ButtonLink>
            </Magnetic>

            <Magnetic>
              <ButtonLink
                href={siteConfig.resumeUrl}
                download={
                  siteConfig.resumeUrl.startsWith('http')
                    ? undefined
                    : siteConfig.resumeDownloadName
                }
                target={siteConfig.resumeUrl.startsWith('http') ? '_blank' : undefined}
                rel={
                  siteConfig.resumeUrl.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                variant="secondary"
                onClick={() => trackEvent('click_download_resume', { location: 'hero' })}
              >
                <Download size={15} />
                <span>{t.hero.downloadResume}</span>
              </ButtonLink>
            </Magnetic>

            <a
              href="#contact"
              onClick={() => trackEvent('click_contact', { location: 'hero' })}
              className="ms-1 inline-flex items-center gap-1.5 border-b border-ivory/25 pb-1 text-sm text-ivory/80 transition-colors hover:border-accent hover:text-accent"
            >
              {t.hero.contactMe}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.08 }}
            className="mt-10"
          >
            <SocialLinks location="hero" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
