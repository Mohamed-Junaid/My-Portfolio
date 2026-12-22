'use client'

import { Reveal } from './Reveal'
import { TextMaskReveal } from './MotionPrimitives'

type Props = {
  index?: string
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: Props) {
  const isCenter = align === 'center'

  return (
    <div
      className={
        isCenter
          ? 'mx-auto mb-14 max-w-2xl text-center'
          : 'mb-14 max-w-2xl text-start'
      }
    >
      <Reveal>
        <span className="eyebrow mb-4 inline-block">{eyebrow}</span>
      </Reveal>

      <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-ivory sm:text-5xl md:text-[3.4rem]">
        <TextMaskReveal>{title}</TextMaskReveal>
      </h2>

      {description && (
        <Reveal delay={1}>
          <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
