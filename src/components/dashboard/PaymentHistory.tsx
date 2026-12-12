'use client'

import { useEffect, useState } from 'react'
import { Receipt } from 'lucide-react'
import api, { type PaymentRecord, type PaymentStatus } from '@/src/lib/api'
import { formatPrice } from '@/src/hooks/useAttemptPrice'
import { StoneCard, SigilBadge } from '@/src/components/primitives'

const STATUS_LABEL: Record<PaymentStatus, string> = {
  paid: 'Paid',
  refunded: 'Refunded',
  disputed: 'Disputed',
  dispute_lost: 'Charged back',
}

const STATUS_COLOR: Record<PaymentStatus, string> = {
  paid: 'text-[color:var(--color-chessboard-verdant)]',
  refunded: 'text-[color:var(--color-chessboard-silver)]',
  disputed: 'text-[color:var(--color-chessboard-crimson-bright)]',
  dispute_lost: 'text-[color:var(--color-chessboard-crimson-bright)]',
}

/**
 * The user's war-room purchases. Renders nothing for users who have never paid
 * (cohort members, admins), so it can sit on every dashboard.
 */
export function PaymentHistory({ refreshKey }: { refreshKey?: unknown }) {
  const [payments, setPayments] = useState<PaymentRecord[] | null>(null)

  useEffect(() => {
    let alive = true
    api.payments
      .history()
      .then((r) => {
        if (alive) setPayments(r.payments ?? [])
      })
      .catch(() => {
        if (alive) setPayments([])
      })
    return () => {
      alive = false
    }
  }, [refreshKey])

  if (!payments || payments.length === 0) return null

  return (
    <div className="space-y-4">
      <SigilBadge icon={Receipt} tone="gold">
        Payments
      </SigilBadge>
      <StoneCard className="divide-y divide-[color:var(--color-chessboard-silver)]/10 p-0">
        {payments.map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
            <div className="min-w-0">
              <p
                className="text-[color:var(--color-chessboard-ghost)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {p.credits === 1 ? 'War room attempt' : `${p.credits} war room attempts`}
              </p>
              <p className="text-[11px] text-[color:var(--color-chessboard-smoke)]">
                {new Date(p.createdAt).toLocaleDateString(undefined, {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[color:var(--color-chessboard-ghost)]">
                {formatPrice(p.amountTotal, p.currency)}
              </p>
              <p
                className={`text-[10px] uppercase tracking-[0.16em] ${STATUS_COLOR[p.status] ?? ''}`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {STATUS_LABEL[p.status] ?? p.status}
              </p>
            </div>
          </div>
        ))}
      </StoneCard>
    </div>
  )
}
