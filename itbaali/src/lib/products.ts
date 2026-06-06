import { createClient } from '@/lib/supabase/server'
import type { Locale } from '@/lib/i18n/config'

export type Product = {
  id: string
  slug: string
  base_price: number
  image_url: string | null
  turnaround_days: number
  name: string
  description: string
  category_name?: string
}

const fallbackProducts: Record<Locale, Product[]> = {
  fr: [
    {
      id: '1',
      slug: 'cartes-visite-premium',
      base_price: 299,
      image_url: 'https://placehold.co/800x600/115e59/ffffff?text=Cartes+de+visite',
      turnaround_days: 3,
      name: 'Cartes de visite premium',
      description: 'Cartes 350g, finition au choix, impression haute définition.',
      category_name: 'Cartes de visite',
    },
    {
      id: '2',
      slug: 'banderoles-publicitaires',
      base_price: 890,
      image_url: 'https://placehold.co/800x600/0f766e/ffffff?text=Banderoles',
      turnaround_days: 5,
      name: 'Banderoles publicitaires',
      description: 'Banderoles PVC et mesh pour intérieur et extérieur.',
      category_name: 'Signalétique',
    },
    {
      id: '3',
      slug: 'flyers-a5',
      base_price: 450,
      image_url: 'https://placehold.co/800x600/134e4a/ffffff?text=Flyers',
      turnaround_days: 4,
      name: 'Flyers A5',
      description: 'Flyers promotionnels, papier couché 170g, recto-verso.',
      category_name: 'Marketing',
    },
    {
      id: '4',
      slug: 'packaging-sur-mesure',
      base_price: 1200,
      image_url: 'https://placehold.co/800x600/f59e0b/ffffff?text=Packaging',
      turnaround_days: 7,
      name: 'Packaging sur mesure',
      description: 'Boîtes et emballages personnalisés pour votre marque.',
      category_name: 'Packaging',
    },
  ],
  en: [
    {
      id: '1',
      slug: 'cartes-visite-premium',
      base_price: 299,
      image_url: 'https://placehold.co/800x600/115e59/ffffff?text=Business+Cards',
      turnaround_days: 3,
      name: 'Premium business cards',
      description: '350g cards, choice of finish, high-definition printing.',
      category_name: 'Business cards',
    },
    {
      id: '2',
      slug: 'banderoles-publicitaires',
      base_price: 890,
      image_url: 'https://placehold.co/800x600/0f766e/ffffff?text=Banners',
      turnaround_days: 5,
      name: 'Advertising banners',
      description: 'PVC and mesh banners for indoor and outdoor use.',
      category_name: 'Signage',
    },
    {
      id: '3',
      slug: 'flyers-a5',
      base_price: 450,
      image_url: 'https://placehold.co/800x600/134e4a/ffffff?text=Flyers',
      turnaround_days: 4,
      name: 'A5 flyers',
      description: 'Promotional flyers, 170g coated paper, double-sided.',
      category_name: 'Marketing',
    },
    {
      id: '4',
      slug: 'packaging-sur-mesure',
      base_price: 1200,
      image_url: 'https://placehold.co/800x600/f59e0b/ffffff?text=Packaging',
      turnaround_days: 7,
      name: 'Custom packaging',
      description: 'Custom boxes and packaging for your brand.',
      category_name: 'Packaging',
    },
  ],
  ar: [
    {
      id: '1',
      slug: 'cartes-visite-premium',
      base_price: 299,
      image_url: 'https://placehold.co/800x600/115e59/ffffff?text=بطاقات+أعمال',
      turnaround_days: 3,
      name: 'بطاقات أعمال فاخرة',
      description: 'بطاقات 350غ، تشطيب حسب الاختيار، طباعة عالية الدقة.',
      category_name: 'بطاقات أعمال',
    },
    {
      id: '2',
      slug: 'banderoles-publicitaires',
      base_price: 890,
      image_url: 'https://placehold.co/800x600/0f766e/ffffff?text=لافتات',
      turnaround_days: 5,
      name: 'لافتات إعلانية',
      description: 'لافتات PVC وmesh للاستخدام الداخلي والخارجي.',
      category_name: 'لوحات إشارية',
    },
    {
      id: '3',
      slug: 'flyers-a5',
      base_price: 450,
      image_url: 'https://placehold.co/800x600/134e4a/ffffff?text=منشورات',
      turnaround_days: 4,
      name: 'منشورات A5',
      description: 'منشورات ترويجية، ورق 170غ، وجهان.',
      category_name: 'تسويق',
    },
    {
      id: '4',
      slug: 'packaging-sur-mesure',
      base_price: 1200,
      image_url: 'https://placehold.co/800x600/f59e0b/ffffff?text=تغليف',
      turnaround_days: 7,
      name: 'تغليف مخصص',
      description: 'صناديق وتغليف مخصص لعلامتك التجارية.',
      category_name: 'تغليف',
    },
  ],
}

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project')
  )
}

export async function getProducts(locale: Locale): Promise<Product[]> {
  if (!isSupabaseConfigured()) {
    return fallbackProducts[locale]
  }

  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('products')
      .select(
        `
        id,
        slug,
        base_price,
        image_url,
        turnaround_days,
        product_translations!inner (
          name,
          description,
          locale
        ),
        categories (
          category_translations (
            name,
            locale
          )
        )
      `
      )
      .eq('is_active', true)
      .eq('product_translations.locale', locale)

    if (error || !data?.length) {
      return fallbackProducts[locale]
    }

    return data.map((p) => {
      const translations = p.product_translations as Array<{
        name: string
        description: string
        locale: string
      }>
      const categoryTranslations = (
        p.categories as {
          category_translations?: Array<{ name: string; locale: string }>
        } | null
      )?.category_translations

      return {
        id: p.id,
        slug: p.slug,
        base_price: Number(p.base_price),
        image_url: p.image_url,
        turnaround_days: p.turnaround_days,
        name: translations[0]?.name ?? '',
        description: translations[0]?.description ?? '',
        category_name: categoryTranslations?.find((t) => t.locale === locale)?.name,
      }
    })
  } catch {
    return fallbackProducts[locale]
  }
}

export async function getProductBySlug(
  slug: string,
  locale: Locale
): Promise<Product | null> {
  const products = await getProducts(locale)
  return products.find((p) => p.slug === slug) ?? null
}
