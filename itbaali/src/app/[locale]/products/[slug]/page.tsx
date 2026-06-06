import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getProductBySlug } from '@/lib/products'
import { AddToCartForm } from '@/components/products/add-to-cart-form'
import type { Locale } from '@/lib/i18n/config'

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'products' })
  const product = await getProductBySlug(slug, locale as Locale)

  if (!product) notFound()

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
        {product.image_url && (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        )}
      </div>

      <div>
        {product.category_name && (
          <p className="text-sm uppercase tracking-wide text-teal-700">
            {product.category_name}
          </p>
        )}
        <h1 className="mt-2 text-4xl font-bold">{product.name}</h1>
        <p className="mt-4 text-slate-600">{product.description}</p>
        <p className="mt-6 text-2xl font-semibold text-teal-800">
          {t('from')} {product.base_price.toFixed(2)} MAD
        </p>
        <p className="mt-1 text-sm text-slate-500">
          {t('estimated')} : {product.turnaround_days} {t('days')}
        </p>

        <div className="mt-8">
          <AddToCartForm product={product} locale={locale as Locale} />
        </div>
      </div>
    </div>
  )
}
