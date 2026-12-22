'use client'

import {
  Bot,
  Boxes,
  Code2,
  Database,
  Flame,
  Globe,
  Languages,
  Layers,
  Rocket,
  Server,
  Sparkles,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { skills } from '@/data/content'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layers,
  Workflow,
  Server,
  Flame,
  Wrench,
  Rocket,
  Sparkles,
  Bot,
  Boxes,
  Database,
  Globe,
  Languages,
}

export function Skills() {
  const { t, isArabic } = useLanguage()

  return (
    <section id="skills" className="section scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={t.skills.eyebrow}
        title={t.skills.title}
        description={t.skills.description}
      />

      {/* Original 4-column arrangement with classy editorial styling */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, i) => {
          const Icon = iconMap[group.icon] ?? Sparkles
          const categoryName = t.skills.categories[group.category] ?? group.category
          const isAI = group.category === 'AI-Assisted Development'

          return (
            <Reveal key={group.category} delay={i % 4} as="article">
              <div
                className={cn(
                  'group flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1',
                  isAI
                    ? 'studio-surface'
                    : 'border border-ivory/15 bg-charcoal/80 hover:border-accent/50'
                )}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105',
                      isAI
                        ? 'border border-[#C9A86A]/35 bg-[#C9A86A]/10 studio-accent'
                        : 'border border-accent/25 bg-accent/10 text-accent'
                    )}
                  >
                    <Icon size={18} strokeWidth={1.6} />
                  </div>
                  <h3
                    className={cn(
                      'leading-snug',
                      isArabic
                        ? 'font-arabic text-sm font-semibold'
                        : 'font-serif text-[1.28rem] font-normal tracking-tight',
                      isAI ? 'studio-ink' : 'text-ivory'
                    )}
                  >
                    {categoryName}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const text = t.skills.itemTranslations[item] ?? item
                    const isCodeToken = text.includes('+') || text.includes('#')
                    return (
                      <span
                        key={item}
                        className={cn(
                          'rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors',
                          isAI
                            ? 'border border-white/15 bg-white/[0.06] text-[#F3EFE6]'
                            : 'border border-ivory/12 bg-obsidian/55 text-ivory/90 group-hover:border-ivory/20'
                        )}
                      >
                        <bdi dir={isCodeToken ? 'ltr' : undefined}>
                          {isCodeToken ? `\u200E${text}\u200E` : text}
                        </bdi>
                      </span>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
