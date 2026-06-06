import { z } from 'zod'

export const quoteSchema = z.object({
  contact_name: z.string().min(2),
  contact_email: z.string().email(),
  contact_phone: z.string().min(8),
  company_name: z.string().optional(),
  city: z.string().min(2),
  notes: z.string().optional(),
})

export type QuoteFormValues = z.infer<typeof quoteSchema>
