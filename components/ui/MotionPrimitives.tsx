'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const

/**
 * Self-drawing architectural hairline rule triggered on scroll into view.
 */
export function HairlineRule({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-left rtl:origin-right bg-ivory/10 ${className}`}
    />
  )
}

/**
 * Masked upward text reveal for editorial display headlines.
 */
export function TextMaskReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: {
  children: ReactNode
  delay?: number
  className?: string
  immediate?: boolean
}) {
  if (immediate) {
    return (
      <span className={`block overflow-hidden pb-[0.22em] -mb-[0.22em] ps-[0.08em] -ms-[0.08em] pe-[0.08em] ${className}`}>
        <motion.span
          className="block"
          initial={{ y: '108%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      </span>
    )
  }

  return (
    <span className={`block overflow-hidden pb-[0.22em] -mb-[0.22em] ps-[0.08em] -ms-[0.08em] pe-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Subtle magnetic cursor pull for primary CTAs and icon buttons.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className = '',
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
