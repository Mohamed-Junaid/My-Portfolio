'use client'

import { certifications } from '@/data/content'
import { useLanguage } from '@/context/LanguageContext'

function MarqueeTrack({
  items,
  reverse = false,
}: {
  items: string[]
  reverse?: boolean
}) {
  // Duplicate items enough times inside each half so even ultrawide screens
  // never expose a blank gap. Always run layout LTR so translateX(-50%) loops
  // seamlessly in both English and Arabic modes.
  const half = [...items, ...items]

  const renderGroup = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-10 pe-10">
      {half.map((item, i) => {
        const isCodeToken = item.includes('+') || item.includes('#')
        const isItalic = i % 2 === 1
        return (
          <div key={`${prefix}-${item}-${i}`} className="flex shrink-0 items-center gap-10">
            <span
              className={`whitespace-nowrap font-serif text-2xl tracking-tight sm:text-3xl ${
                isItalic ? 'studio-muted italic' : 'studio-ink'
              }`}
            >
              <bdi dir={isCodeToken ? 'ltr' : undefined}>
                {isCodeToken ? `\u200E${item}\u200E` : item}
              </bdi>
            </span>
            <span
              aria-hidden="true"
              className="studio-accent text-[10px] opacity-80"
            >
              ◆
            </span>
          </div>
        )
      })}
    </div>
  )

  return (
    <div dir="ltr" className="mask-fade-x group flex overflow-hidden py-5">
      <div
        className="flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused]"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {renderGroup('a')}
        {renderGroup('b')}
      </div>
    </div>
  )
}

export function Certifications() {
  const { t } = useLanguage()
  const mid = Math.ceil(certifications.length / 2)
  const first = certifications.slice(0, mid)
  const second = certifications.slice(mid)

  return (
    <section
      id="certifications"
      className="section scroll-mt-24 py-16 sm:py-24"
      aria-label={t.certifications.title}
    >
      <div className="studio-surface relative overflow-hidden rounded-[2.5rem] py-10 sm:rounded-[3.5rem] sm:py-12">
        {/* subtle warm glow echoing the hero curve */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full blur-[110px]"
          style={{ background: 'rgba(201,168,106,0.14)' }}
        />

        <div className="relative mb-6 flex flex-wrap items-baseline justify-between gap-4 px-8 sm:px-14">
          <span className="studio-accent font-mono text-[11px] uppercase tracking-[0.22em]">
            {t.certifications.eyebrow}
          </span>
          <span className="studio-muted font-mono text-[11px]">
            {t.certifications.description}
          </span>
        </div>

        <div className="relative border-t border-white/10">
          <MarqueeTrack items={first} />
          <div className="h-px w-full bg-white/[0.08]" />
          <MarqueeTrack items={second} reverse />
        </div>
      </div>
    </section>
  )
}
