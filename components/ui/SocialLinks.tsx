'use client'

import { Instagram, Linkedin, Mail } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/icons/WhatsAppIcon'
import { siteConfig } from '@/data/site'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const links = [
  { key: 'linkedin', label: 'LinkedIn', href: siteConfig.socials.linkedin, Icon: Linkedin, external: true },
  { key: 'instagram', label: 'Instagram', href: siteConfig.socials.instagram, Icon: Instagram, external: true },
  { key: 'email', label: 'Email', href: siteConfig.socials.email, Icon: Mail, external: false },
  { key: 'whatsapp', label: 'WhatsApp', href: siteConfig.socials.whatsapp, Icon: WhatsAppIcon, external: true },
]

export function SocialLinks({
  className,
  location = 'page',
}: {
  className?: string
  location?: string
}) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {links.map(({ key, label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          onClick={() =>
            trackEvent(`click_${key}`, {
              location,
            })
          }
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-stone transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
  )
}
