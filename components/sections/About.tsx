'use client'

import {
  Briefcase,
  GraduationCap,
  MapPin,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Counter } from '@/components/ui/Counter'
import { useLanguage } from '@/context/LanguageContext'

const factIconList: LucideIcon[] = [UserRound, MapPin, Briefcase, GraduationCap]

export function About() {
  const { t, isArabic } = useLanguage()

  return (
    <section id="about" className="section scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        description={t.about.headline}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Story card with integrated stats strip (curved dark studio surface) */}
        <Reveal className="lg:col-span-3">
          <div className="studio-surface relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[100px]"
              style={{ background: 'rgba(201,168,106,0.16)' }}
            />

            <div className="relative space-y-5">
              {t.about.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="studio-muted text-pretty text-[15px] leading-[1.82] sm:text-base"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="relative mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {t.about.stats.map((s) => (
                <div key={s.label}>
                  <div
                    className={
                      isArabic
                        ? 'studio-ink font-arabic text-3xl font-semibold tabular-nums sm:text-4xl'
                        : 'studio-ink font-serif text-4xl font-normal tabular-nums tracking-tight sm:text-[2.75rem]'
                    }
                  >
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="studio-accent mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] sm:text-[11px]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Facts stack */}
        <Reveal delay={1} className="lg:col-span-2">
          <div className="grid h-full gap-4">
            {t.about.facts.map((fact, idx) => {
              const Icon = factIconList[idx] ?? UserRound
              return (
                <div
                  key={idx}
                  className="group flex items-center gap-4 rounded-2xl border border-ivory/15 bg-charcoal/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-105">
                    <Icon size={19} strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                      {fact.label}
                    </div>
                    <div className="mt-0.5 text-[15px] font-medium text-ivory">
                      {fact.value}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
