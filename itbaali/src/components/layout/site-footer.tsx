'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n/config'

export function SiteFooter() {
  const t = useTranslations('nav')
  const locale = useLocale() as Locale
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <p className="text-sm text-slate-500">
          © {year} ITBAALI — Impression & publicité au Maroc
        </p>
        <nav className="flex gap-6 text-sm">
          <Link href={`/${locale}/products`} className="hover:text-teal-700">
            {t('products')}
          </Link>
          <Link href={`/${locale}/quote`} className="hover:text-teal-700">
            {t('quote')}
          </Link>
        </nav>
      </div>
    </footer>
  )
}
