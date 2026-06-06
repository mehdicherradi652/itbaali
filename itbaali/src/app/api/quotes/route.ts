import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { quoteSchema } from '@/lib/validations/quote'

function generateReference() {
  return `ITB-${new Date().getFullYear()}-${Math.floor(Math.random() * 9000 + 1000)}`
}

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project')
  )
}

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = quoteSchema.safeParse(body.contact)

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
  }

  const reference = generateReference()

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ reference, mode: 'demo' })
  }

  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { data: quote, error } = await supabase
      .from('quote_requests')
      .insert({
        user_id: user?.id ?? null,
        reference_code: reference,
        ...parsed.data,
      })
      .select('id, reference_code')
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (Array.isArray(body.items) && body.items.length > 0) {
      await supabase.from('quote_items').insert(
        body.items.map(
          (item: {
            productId: string
            quantity: number
            unitPrice: number
            options: Record<string, string>
          }) => ({
            quote_id: quote.id,
            product_id: item.productId,
            quantity: item.quantity,
            unit_price: item.unitPrice,
            options: item.options,
          })
        )
      )
    }

    return NextResponse.json({ reference: quote.reference_code })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
