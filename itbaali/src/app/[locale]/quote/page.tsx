import { getTranslations, setRequestLocale } from 'next-intl/server'
import { QuoteForm } from '@/components/quote/quote-form'

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'quote' })

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">{t('title')}</h1>
      <p className="mt-2 text-slate-600">{t('subtitle')}</p>
      <div className="mt-8">
        <QuoteForm />
      </div>
    </div>
  )
}
