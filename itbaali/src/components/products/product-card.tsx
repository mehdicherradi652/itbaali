import Image from 'next/image'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { Product } from '@/lib/products'
import type { Locale } from '@/lib/i18n/config'

export async function ProductCard({
  product,
  locale,
}: {
  product: Product
  locale: Locale
}) {
  const t = await getTranslations({ locale, namespace: 'products' })

  return (
    <Card className="overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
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
        {product.category_name && (
          <p className="text-xs uppercase tracking-wide text-teal-700">
            {product.category_name}
          </p>
        )}
        <CardTitle className="text-lg">{product.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="line-clamp-3 text-sm text-slate-600">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold">{product.base_price.toFixed(2)} MAD</span>
          <span className="text-xs text-slate-500">
            {product.turnaround_days} {t('days')}
          </span>
        </div>
        <Button asChild className="mt-4 w-full">
          <Link href={`/${locale}/products/${product.slug}`}>{t('details')}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
