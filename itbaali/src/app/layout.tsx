import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Noto_Sans_Arabic } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

const notoArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-arabic',
})

export const metadata: Metadata = {
  title: 'ITBAALI — Impression & publicité au Maroc',
  description:
    'Cartes de visite, signalétique, packaging et PLV. Devis rapide, qualité professionnelle.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={`${plusJakarta.variable} ${notoArabic.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
