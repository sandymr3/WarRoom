'use client'

import { useEffect, useState } from 'react'
import api from '@/src/lib/api'

/** Shown until the backend answers, or if payments are unavailable. */
export const FALLBACK_ATTEMPT_PRICE = '$49'

// One request per page load, shared by every component that shows the price.
let pending: Promise<string> | null = null

function loadPrice(): Promise<string> {
  if (!pending) {
    pending = api.payments
      .price()
      .then((p) => formatPrice(p.amount, p.currency))
      .catch(() => {
        pending = null // try again on the next mount
        return FALLBACK_ATTEMPT_PRICE
      })
  }
  return pending
}

/** "$49" for whole amounts, "$49.50" otherwise, in the price's own currency. */
export function formatPrice(amount: number, currency: string): string {
  const whole = amount % 100 === 0
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase(),
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(amount / 100)
  } catch {
    return `${(amount / 100).toFixed(whole ? 0 : 2)} ${currency.toUpperCase()}`
  }
}

/**
 * The price of one war-room attempt as set in Stripe, e.g. "$49". Changing the
 * price in the Stripe dashboard updates it here without a deploy.
 */
export function useAttemptPrice(): string {
  const [price, setPrice] = useState(FALLBACK_ATTEMPT_PRICE)
  useEffect(() => {
    let alive = true
    loadPrice().then((p) => {
      if (alive) setPrice(p)
    })
    return () => {
      alive = false
    }
  }, [])
  return price
}
