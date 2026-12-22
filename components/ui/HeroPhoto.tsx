'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useProfileImage } from '@/lib/useProfileImage'
import { siteConfig } from '@/data/site'
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives'

/**
 * Single persistent studio portrait at a calm, balanced scale:
 * - Light mode: rests inside the curved deep-espresso backdrop plate.
 * - Dark mode: backdrop fades away seamlessly into the obsidian canvas.
 * Zero remounts, zero border-radius animation, zero layout shift —
 * theme changes are composited smoothly by the browser View Transitions API.
 */
export function HeroPhoto() {
  const show = useProfileImage()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 48])
  const scale = useTransform(scrollY, [0, 700], [1, 1.05])
  const opacity = useTransform(scrollY, [0, 650], [1, 0.45])

  if (!show) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-[14%] right-0 top-[14%] z-0 hidden w-[36%] max-w-[490px] rtl:left-0 rtl:right-auto lg:block"
    >
      {/* Curved deep-espresso backdrop (visible in light mode) */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
        className="absolute inset-0 overflow-hidden rounded-l-[999px] border-y border-l border-accent/25 shadow-[0_28px_80px_-28px_rgba(26,23,20,0.35)] dark:opacity-0 rtl:rounded-l-none rtl:rounded-r-[999px] rtl:border-l-0 rtl:border-r"
        style={{
          background:
            'radial-gradient(ellipse 80% 80% at 58% 42%, #24201b 0%, #14120f 55%, #0e0d0b 100%)',
        }}
      >
        <div
          className="absolute bottom-[10%] right-[12%] h-[58%] w-[60%] rounded-full blur-[90px] rtl:left-[12%] rtl:right-auto"
          style={{
            background:
              'radial-gradient(circle, rgba(201,168,106,0.20) 0%, rgba(110,80,38,0.07) 58%, transparent 80%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'linear-gradient(to top, #0e0d0b 0%, rgba(14,13,11,0.55) 48%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Single persistent portrait — stable shape, zero GPU flicker */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.25, ease: EDITORIAL_EASE }}
        style={{ y, scale, opacity }}
        className="relative h-full w-full overflow-hidden rounded-l-[999px] rtl:rounded-l-none rtl:rounded-r-[999px]"
      >
        {/* Subtle dark-mode warm rim glow */}
        <div
          className="absolute bottom-[14%] right-[14%] h-[55%] w-[62%] rounded-full opacity-0 blur-[95px] dark:opacity-100 rtl:left-[14%] rtl:right-auto"
          style={{
            background:
              'radial-gradient(circle, rgba(201,168,106,0.20) 0%, rgba(110,80,38,0.07) 60%, transparent 80%)',
          }}
        />

        <Image
          src={siteConfig.profile.image}
          alt=""
          fill
          priority
          quality={95}
          sizes="(max-width: 1024px) 0px, 36vw"
          className="hero-photo-mask-dark object-cover object-[54%_16%] contrast-[1.03] brightness-[0.97]"
        />

        {/* Dark-mode dissolves */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-obsidian to-transparent opacity-0 dark:opacity-100 rtl:left-auto rtl:right-0 rtl:bg-gradient-to-l" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-obsidian to-transparent opacity-0 dark:opacity-100" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian to-transparent opacity-0 dark:opacity-100" />
      </motion.div>
    </div>
  )
}
