'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export type SigilTone = 'gold' | 'crimson' | 'verdant' | 'amethyst' | 'silver'

export interface SigilBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  icon?: LucideIcon
  tone?: SigilTone
  children: ReactNode
}

const TONE_STYLES: Record<SigilTone, string> = {
  gold:
    'bg-transparent dark:bg-[color:var(--color-chessboard-gold)]/[0.10] text-zinc-700 dark:text-[color:var(--color-chessboard-gold)] border-zinc-300 dark:border-[color:var(--color-chessboard-gold)]/30',
  crimson:
    'bg-transparent dark:bg-[color:var(--color-chessboard-crimson)]/[0.15] text-zinc-700 dark:text-[color:var(--color-chessboard-crimson-bright)] border-zinc-300 dark:border-[color:var(--color-chessboard-crimson)]/35',
  verdant:
    'bg-transparent dark:bg-[color:var(--color-chessboard-verdant)]/[0.15] text-zinc-700 dark:text-[color:var(--color-chessboard-verdant)] border-zinc-300 dark:border-[color:var(--color-chessboard-verdant)]/35',
  amethyst:
    'bg-transparent dark:bg-[color:var(--color-chessboard-amethyst)]/[0.15] text-zinc-700 dark:text-[color:var(--color-chessboard-amethyst)] border-zinc-300 dark:border-[color:var(--color-chessboard-amethyst)]/35',
  silver:
    'bg-transparent dark:bg-[color:var(--color-chessboard-silver)]/[0.12] text-zinc-700 dark:text-[color:var(--color-chessboard-silver)] border-zinc-300 dark:border-[color:var(--color-chessboard-silver)]/30',
}

/**
 * <SigilBadge /> — small house-banner chip used for section labels
 * ("The Trial", "The Panel") and status pills.
 */
export const SigilBadge = forwardRef<HTMLSpanElement, SigilBadgeProps>(
  function SigilBadge(
    { icon: Icon, tone = 'gold', children, className, ...rest },
    ref,
  ) {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]',
          'rounded-[2px] border whitespace-nowrap',
          TONE_STYLES[tone],
          className,
        )}
        style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.12em' }}
        {...rest}
      >
        {Icon && <Icon className="h-3 w-3 shrink-0" aria-hidden />}
        {children}
      </span>
    )
  },
)
