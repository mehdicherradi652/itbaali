import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getProducts } from '@/lib/products'
import { ProductCard } from '@/components/products/product-card'
import type { Locale } from '@/lib/i18n/config'

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'products' })
  const products = await getProducts(locale as Locale)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">{t('title')}</h1>
        <p className="mt-2 text-slate-600">{t('subtitle')}</p>
      </div>

      {products.length === 0 ? (
        <p className="rounded-xl border bg-white p-8 text-center text-slate-500">
          {t('empty')}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale as Locale} />
          ))}
        </div>
      )}
    </div>
  )
}
