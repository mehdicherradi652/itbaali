'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { useCartStore } from '@/stores/cart-store'
import { ShoppingCart, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { locales, type Locale } from '@/lib/i18n/config'

export function SiteHeader() {
  const t = useTranslations('nav')
  const locale = useLocale() as Locale
  const items = useCartStore((s) => s.items)
  const count = items.reduce((n, i) => n + i.quantity, 0)

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '212600000000'
  const whatsapp = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Bonjour ITBAALI')}`

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href={`/${locale}`} className="text-xl font-bold tracking-tight text-teal-800">
          ITBAALI
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href={`/${locale}`} className="text-sm font-medium hover:text-teal-700">
            {t('home')}
          </Link>
          <Link href={`/${locale}/products`} className="text-sm font-medium hover:text-teal-700">
            {t('products')}
          </Link>
          <Link href={`/${locale}/quote`} className="text-sm font-medium hover:text-teal-700">
            {t('quote')}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 sm:flex">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                className={`rounded-md px-2 py-1 text-xs font-medium uppercase ${
                  l === locale ? 'bg-teal-100 text-teal-800' : 'text-slate-500 hover:text-teal-700'
                }`}
              >
                {l}
              </Link>
            ))}
          </div>

          <Button asChild variant="outline" size="icon">
            <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle className="h-4 w-4" />
            </a>
          </Button>

          <Button asChild className="relative">
            <Link href={`/${locale}/cart`} aria-label={t('cart')}>
              <ShoppingCart className="h-4 w-4" />
              {count > 0 && (
                <Badge className="absolute -end-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full px-1">
                  {count}
                </Badge>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
