'use client'

import { useState, type FormEvent } from 'react'
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { WhatsAppIcon } from '@/components/ui/icons/WhatsAppIcon'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'
import { trackEvent } from '@/lib/analytics'

type Detail = {
  key: string
  Icon: LucideIcon | ComponentType<{ size?: string | number; className?: string }>
  label: string
  value: string
  href: string
  external?: boolean
  dir?: 'ltr'
}

const fieldClass =
  'w-full rounded-xl border border-ivory/15 bg-obsidian/55 px-4 py-3 text-sm text-ivory outline-none transition-all placeholder:text-stone/60 focus:border-accent focus:ring-1 focus:ring-accent/40'

export function Contact() {
  const [sent, setSent] = useState(false)
  const { t, isArabic } = useLanguage()

  const details: Detail[] = [
    {
      key: 'email',
      Icon: Mail,
      label: t.contact.labels.email,
      value: siteConfig.email,
      href: siteConfig.socials.email,
      dir: 'ltr',
    },
    {
      key: 'phone',
      Icon: Phone,
      label: t.contact.labels.phone,
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s/g, '')}`,
      dir: 'ltr',
    },
    {
      key: 'whatsapp',
      Icon: WhatsAppIcon,
      label: t.contact.labels.whatsapp,
      value: t.contact.values.whatsappChat,
      href: siteConfig.socials.whatsapp,
      external: true,
    },
    {
      key: 'linkedin',
      Icon: Linkedin,
      label: t.contact.labels.linkedin,
      value: t.contact.values.linkedinConnect,
      href: siteConfig.socials.linkedin,
      external: true,
    },
    {
      key: 'instagram',
      Icon: Instagram,
      label: t.contact.labels.instagram,
      value: '@junu__14',
      href: siteConfig.socials.instagram,
      external: true,
      dir: 'ltr',
    },
    {
      key: 'location',
      Icon: MapPin,
      label: t.contact.labels.location,
      value: t.contact.values.locationVal,
      href: '#',
    },
  ]

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const subject = String(data.get('subject') ?? '')
    const message = String(data.get('message') ?? '')

    trackEvent('submit_contact_form', { location: 'contact_form' })

    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${body}`

    setSent(true)
    setTimeout(() => setSent(false), 4000)
    form.reset()
  }

  return (
    <section id="contact" className="section scroll-mt-24 py-24">
      <SectionHeading
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.description}
      />

      {/* Original 5-column arrangement: 2-col details + 3-col form */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Details panel (curved dark studio surface) */}
        <Reveal className="lg:col-span-2">
          <div className="studio-surface relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full blur-[100px]"
              style={{ background: 'rgba(201,168,106,0.16)' }}
            />

            <div className="relative">
              <h3
                className={
                  isArabic
                    ? 'studio-ink font-arabic text-lg font-semibold'
                    : 'studio-ink font-serif text-2xl font-normal tracking-tight'
                }
              >
                {t.contact.getInTouch}
              </h3>
              <p className="studio-muted mt-1 text-sm">{t.contact.getInTouchSub}</p>

              <div className="mt-5 space-y-2.5">
                {details.map(({ key, Icon, label, value, href, external, dir }) => {
                  const isLink = href !== '#'
                  return (
                    <a
                      key={label}
                      href={href}
                      aria-disabled={!isLink}
                      onClick={(e) => {
                        if (!isLink) {
                          e.preventDefault()
                        } else {
                          trackEvent(`click_${key}`, {
                            location: 'contact_section',
                          })
                        }
                      }}
                      {...(external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-center gap-4 rounded-2xl p-2.5 transition-colors hover:bg-white/[0.06]"
                    >
                      <span className="studio-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A86A]/30 bg-[#C9A86A]/10 transition-transform group-hover:scale-105">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="studio-accent block font-mono text-[10px] uppercase tracking-[0.18em] opacity-85">
                          {label}
                        </span>
                        <span className="studio-ink block truncate text-sm font-medium">
                          <bdi
                            dir={dir}
                            style={
                              dir === 'ltr'
                                ? { direction: 'ltr', unicodeBidi: 'isolate' }
                                : undefined
                            }
                          >
                            {dir === 'ltr' ? `\u200E${value}\u200E` : value}
                          </bdi>
                        </span>
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Form card */}
        <Reveal delay={1} className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            className="flex h-full flex-col gap-4 rounded-3xl border border-ivory/15 bg-charcoal/80 p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-stone"
                >
                  {t.contact.form.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={t.contact.form.namePlaceholder}
                  className={fieldClass}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-stone"
                >
                  {t.contact.form.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={t.contact.form.emailPlaceholder}
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-stone"
              >
                {t.contact.form.subject}
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                placeholder={t.contact.form.subjectPlaceholder}
                className={fieldClass}
              />
            </div>

            <div className="flex flex-1 flex-col">
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-stone"
              >
                {t.contact.form.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder={t.contact.form.messagePlaceholder}
                className={`${fieldClass} min-h-[120px] flex-1 resize-y`}
              />
            </div>

            <Button type="submit" className="mt-2 w-full sm:w-auto sm:self-start">
              {sent ? (
                <>
                  <CheckCircle2 size={16} /> {t.contact.form.sentSuccess}
                </>
              ) : (
                <>
                  <Send size={16} /> {t.contact.form.submit}
                </>
              )}
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
