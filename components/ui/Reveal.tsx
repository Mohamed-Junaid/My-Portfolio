'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { EDITORIAL_EASE } from './MotionPrimitives'

const variants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay: i * 0.08,
      ease: EDITORIAL_EASE,
    },
  }),
}

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'li' | 'article' | 'span'
}

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      variants={variants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
    >
      {children}
    </MotionTag>
  )
}
