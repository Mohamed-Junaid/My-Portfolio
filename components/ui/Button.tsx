'use client'

import { forwardRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type BaseProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}

const styles: Record<NonNullable<BaseProps['variant']>, string> = {
  primary:
    'bg-ivory text-obsidian border border-ivory hover:bg-accent hover:border-accent hover:text-obsidian',
  secondary:
    'bg-transparent text-ivory border border-ivory/20 hover:border-accent hover:text-accent',
  ghost: 'text-stone hover:text-ivory px-0 py-2',
}

const base =
  'group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian active:scale-[0.98]'

export const Button = forwardRef<
  HTMLButtonElement,
  BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(function Button({ children, variant = 'primary', className, ...props }, ref) {
  return (
    <button
      ref={ref}
      className={cn(base, styles[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
})

export const ButtonLink = forwardRef<
  HTMLAnchorElement,
  BaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement>
>(function ButtonLink({ children, variant = 'primary', className, ...props }, ref) {
  return (
    <a
      ref={ref}
      className={cn(base, styles[variant], className)}
      {...props}
    >
      {children}
    </a>
  )
})
