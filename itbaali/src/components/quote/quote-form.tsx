'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { useCartStore } from '@/stores/cart-store'
import { quoteSchema, type QuoteFormValues } from '@/lib/validations/quote'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { Locale } from '@/lib/i18n/config'

export function QuoteForm() {
  const t = useTranslations('quote')
  const locale = useLocale() as Locale
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string | null>(null)
  const items = useCartStore((s) => s.items)
  const clear = useCartStore((s) => s.clear)
  const router = useRouter()

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      contact_name: '',
      contact_email: '',
      contact_phone: '',
      company_name: '',
      city: '',
      notes: '',
    },
  })

  async function onSubmit(values: QuoteFormValues) {
    setLoading(true)
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact: values,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            options: i.options,
          })),
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      setReference(data.reference)
      clear()
    } catch {
      form.setError('root', { message: 'Submission failed' })
    } finally {
      setLoading(false)
    }
  }

  if (reference) {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '212600000000'
    const wa = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Bonjour ITBAALI, référence devis: ${reference}`
    )}`

    return (
      <div className="rounded-2xl border bg-white p-8 text-center">
        <h2 className="text-2xl font-bold text-teal-800">{t('success')}</h2>
        <p className="mt-2 text-slate-600">
          {t('reference')} : <strong>{reference}</strong>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href={wa} target="_blank" rel="noreferrer">
              {t('whatsapp')}
            </a>
          </Button>
          <Button variant="outline" onClick={() => router.push(`/${locale}/products`)}>
            {t('back')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border bg-white p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>{t('name')}</Label>
          <Input {...form.register('contact_name')} />
        </div>
        <div>
          <Label>{t('email')}</Label>
          <Input type="email" {...form.register('contact_email')} />
        </div>
        <div>
          <Label>{t('phone')}</Label>
          <Input {...form.register('contact_phone')} />
        </div>
        <div>
          <Label>{t('company')}</Label>
          <Input {...form.register('company_name')} />
        </div>
        <div className="md:col-span-2">
          <Label>{t('city')}</Label>
          <Input {...form.register('city')} />
        </div>
        <div className="md:col-span-2">
          <Label>{t('notes')}</Label>
          <Textarea rows={4} {...form.register('notes')} />
        </div>
      </div>

      {items.length > 0 && (
        <p className="text-sm text-slate-600">
          {t('itemsIncluded', { count: items.length })}
        </p>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-amber-500 text-slate-900 hover:bg-amber-400"
      >
        {loading ? t('submitting') : t('submit')}
      </Button>
    </form>
  )
}
