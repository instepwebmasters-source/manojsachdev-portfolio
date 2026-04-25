import type { Metadata } from 'next'
import { Syne } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Manoj Sachdev — Infrastructure Leader & Philanthropist',
  description:
    'Founder of Mod Scaff. Strategic leadership in large-scale infrastructure, social impact, and community development across India.',
  keywords: [
    'Manoj Sachdev',
    'Mod Scaff',
    'Infrastructure',
    'IMT Faridabad',
    'Rotary',
    'Scaffolding',
  ],
  authors: [{ name: 'Manoj Sachdev' }],
  openGraph: {
    title: 'Manoj Sachdev',
    description: 'Infrastructure Leader & Philanthropist',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={syne.variable}>
      <body className={syne.className}>{children}</body>
    </html>
  )
}
