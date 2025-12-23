import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Dr. Murat Gultekin - Gynecological Oncologist & Cancer Prevention Expert',
    template: '%s | Dr. Murat Gultekin',
  },
  description: 'Distinguished gynecological oncologist, professor, and cancer prevention advocate. Leading expert in HPV screening, cervical cancer prevention, and patient advocacy in Europe and beyond.',
  keywords: ['gynecological oncology', 'cancer prevention', 'HPV screening', 'cervical cancer', 'oncologist', 'Turkey'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://muratgultekin.com',
    siteName: 'Dr. Murat Gultekin',
    title: 'Dr. Murat Gultekin - Gynecological Oncologist & Cancer Prevention Expert',
    description: 'Distinguished gynecological oncologist, professor, and cancer prevention advocate.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Dr. Murat Gultekin',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Murat Gultekin - Gynecological Oncologist',
    description: 'Leading cancer prevention expert and patient advocate',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
