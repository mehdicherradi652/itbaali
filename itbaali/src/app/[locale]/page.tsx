import Link from 'next/link'
import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getProducts } from '@/lib/products'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Clock, ShieldCheck, Truck } from 'lucide-react'
import type { Locale } from '@/lib/i18n/config'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'home' })
  const tProducts = await getTranslations({ locale, namespace: 'products' })
  const products = (await getProducts(locale as Locale)).slice(0, 4)

  const trustIcons = [Clock, Truck, ShieldCheck]
  const trustKeys = ['trust1', 'trust2', 'trust3'] as const

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-widest text-amber-300">ITBAALI</p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">{t('heroTitle')}</h1>
            <p className="mt-4 text-lg text-teal-100">{t('heroSub')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-amber-500 text-slate-900 hover:bg-amber-400"
              >
                <Link href={`/${locale}/quote`}>{t('ctaQuote')}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href={`/${locale}/products`}>{t('ctaCatalog')}</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Image
              src="https://placehold.co/1200x900/0f766e/ffffff?text=ITBAALI+Print"
              alt="ITBAALI printing"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-b bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3">
          {trustKeys.map((key, i) => {
            const Icon = trustIcons[i]
            return (
              <div key={key} className="flex items-center gap-3 rounded-xl border p-4">
                <Icon className="h-8 w-8 shrink-0 text-teal-700" />
                <p className="font-medium">{t(key)}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-3xl font-bold">{t('featured')}</h2>
            <Link
              href={`/${locale}/products`}
              className="inline-flex items-center gap-1 text-teal-700 hover:underline"
            >
              {t('ctaCatalog')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden transition hover:shadow-lg">
                <div className="relative aspect-[4/3] bg-slate-100">
                  {product.image_url && (
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-2 text-sm text-slate-600">{product.description}</p>
                  <p className="mt-3 font-semibold text-teal-800">
                    {product.base_price.toFixed(2)} MAD
                  </p>
                  <Button asChild className="mt-4 w-full">
                    <Link href={`/${locale}/products/${product.slug}`}>
                      {tProducts('details')}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
