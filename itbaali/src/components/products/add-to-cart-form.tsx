'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useCartStore } from '@/stores/cart-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Product } from '@/lib/products'
import type { Locale } from '@/lib/i18n/config'

export function AddToCartForm({
  product,
  locale,
}: {
  product: Product
  locale: Locale
}) {
  const t = useTranslations('products')
  const [quantity, setQuantity] = useState(100)
  const [finish, setFinish] = useState('mat')
  const addItem = useCartStore((s) => s.addItem)
  const router = useRouter()

  function handleAdd() {
    const priceModifier = finish === 'gloss' ? 0.15 : 0
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: product.image_url ?? undefined,
      quantity,
      unitPrice: product.base_price * (1 + priceModifier),
      options: {
        finish: finish === 'gloss' ? t('finishGloss') : t('finishMat'),
      },
    })
    router.push(`/${locale}/cart`)
  }

  return (
    <div className="space-y-4 rounded-2xl border bg-white p-6">
      <div>
        <Label htmlFor="quantity">{t('quantity')}</Label>
        <Input
          id="quantity"
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>

      <div>
        <Label>{t('finish')}</Label>
        <Select value={finish} onValueChange={setFinish}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mat">{t('finishMat')}</SelectItem>
            <SelectItem value="gloss">{t('finishGloss')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button className="w-full" onClick={handleAdd}>
        {t('addToCart')}
      </Button>
    </div>
  )
}
