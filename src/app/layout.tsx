import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-body',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-heading',
})

export const metadata: Metadata = {
  title: 'Kule Sekuwa Corner - Authentic Open-Fire Dining & Boutique Hospitality',
  description: 'Experience rustic, authentic open-fire culinary traditions with a sleek, minimalist aesthetic at Kule Sekuwa Corner. Reserve your table or book a stay today.',
  keywords: 'sekuwa, Nepali cuisine, open-fire cooking, boutique hotel, restaurant, Kathmandu, fine dining',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-body bg-neutral text-primary antialiased">
        {children}
      </body>
    </html>
  )
}