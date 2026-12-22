'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '@/data/site'

export function Loader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 820)
    const fallback = setTimeout(() => setDone(true), 1800)
    return () => {
      clearTimeout(timer)
      clearTimeout(fallback)
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="flex flex-col items-center gap-6">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-4xl tracking-wide text-ivory sm:text-5xl"
              >
                {siteConfig.name}
              </motion.p>
            </div>

            <div className="h-px w-40 overflow-hidden bg-ivory/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-accent"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="font-mono text-[10px] uppercase tracking-[0.28em] text-stone"
            >
              Dubai · Mobile Engineering
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
