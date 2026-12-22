'use client'

import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const SECTION_IDS = ['about', 'skills', 'experience', 'projects', 'education', 'contact']

const trackContact = () => trackEvent('click_contact', { location: 'navbar' })

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })
  const { t, isArabic } = useLanguage()

  const links = [
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'skills', label: t.nav.skills, href: '#skills' },
    { id: 'experience', label: t.nav.experience, href: '#experience' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'education', label: t.nav.education, href: '#education' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ]

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 32))

  // Track active section as the user scrolls
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    const onScrollTop = () => {
      if (window.scrollY < 260) setActive('')
    }
    window.addEventListener('scroll', onScrollTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScrollTop)
    }
  }, [])

  // Lock scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const displayName = isArabic ? t.hero.name : siteConfig.name

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-obsidian/80 backdrop-blur-md border-b border-ivory/[0.08]'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        {/* Scroll reading progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[1px] origin-left rtl:origin-right bg-accent/80"
        />

        <nav
          aria-label="Primary"
          className="section flex h-20 items-center justify-between"
        >
          {/* Wordmark */}
          <a
            href="#home"
            className="group flex items-baseline whitespace-nowrap"
          >
            <span className="font-serif text-[1.45rem] tracking-tight text-ivory transition-colors duration-300 group-hover:text-accent">
              {displayName}
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={link.id === 'contact' ? trackContact : undefined}
                    className={cn(
                      'relative py-1.5 text-[13px] tracking-wide transition-colors duration-300',
                      isActive ? 'text-ivory' : 'text-stone hover:text-ivory'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <LanguageToggle className="hidden sm:inline-flex" />
            <ThemeToggle />

            <a
              href="#contact"
              onClick={trackContact}
              className="hidden items-center gap-1.5 border border-ivory/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory transition-all duration-300 hover:border-accent hover:bg-accent hover:text-obsidian md:inline-flex"
            >
              <span>{t.nav.letsTalk}</span>
              <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-accent hover:text-accent lg:hidden"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Full-screen editorial mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-8 pb-12 pt-28 lg:hidden"
          >
            <ul className="flex flex-col border-t border-ivory/10">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.04, duration: 0.4, ease: EDITORIAL_EASE }}
                  className="border-b border-ivory/10"
                >
                  <a
                    href={link.href}
                    onClick={() => {
                      if (link.id === 'contact') trackContact()
                      setOpen(false)
                    }}
                    className="flex items-center justify-between py-4"
                  >
                    <span className="font-serif text-3xl text-ivory">{link.label}</span>
                    <span className="font-mono text-xs text-accent">
                      0{i + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="flex items-center justify-between pt-8">
              <LanguageToggle />
              <a
                href={`mailto:${siteConfig.email}`}
                onClick={() => setOpen(false)}
                className="font-mono text-xs text-stone hover:text-accent"
              >
                {siteConfig.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
