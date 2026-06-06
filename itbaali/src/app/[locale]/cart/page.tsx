'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { useCartStore } from '@/stores/cart-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Trash2 } from 'lucide-react'
import type { Locale } from '@/lib/i18n/config'

export default function CartPage() {
  const t = useTranslations('cart')
  const locale = useLocale() as Locale
  const { items, removeItem, updateQuantity, total } = useCartStore()
  const subtotal = total()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">{t('empty')}</h1>
        <p className="mt-2 text-slate-600">{t('emptySub')}</p>
        <Button asChild className="mt-6">
          <Link href={`/${locale}/products`}>{t('browse')}</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold">{t('title')}</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-2xl border bg-white p-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                {item.imageUrl && (
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-slate-500">
                  {Object.entries(item.options)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(' · ')}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Input
                    type="number"
                    min={1}
                    className="w-24"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                  />
                  <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="font-semibold">
                {(item.unitPrice * item.quantity).toFixed(2)} MAD
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-semibold">{t('summary')}</h2>
          <Separator className="my-4" />
          <div className="flex justify-between">
            <span>{t('subtotal')}</span>
            <span className="font-semibold">{subtotal.toFixed(2)} MAD</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">{t('note')}</p>
          <Button
            asChild
            className="mt-6 w-full bg-amber-500 text-slate-900 hover:bg-amber-400"
          >
            <Link href={`/${locale}/quote`}>{t('requestQuote')}</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
