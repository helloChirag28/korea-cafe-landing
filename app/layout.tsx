import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '서울 드림 — Seoul Dream Travel',
  description: 'Luxury travel experiences across South Korea — from neon-soaked Seoul cafés to ancient mountain temples.',
  keywords: ['South Korea', 'Seoul', 'travel', 'café', 'Jeju', 'Busan', 'luxury travel'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
