import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ToastProvider } from '@/components/toast'
import { NetworkStatus } from '@/components/network-status'
import { MobileNav } from '@/components/mobile-nav'
import { OfflineBanner } from '@/components/offline-banner'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Nishwallet - Teen Wallet & Spending Dashboard',
  description: 'Smart wallet management for teens with parent controls and real-time spending insights',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased pb-20 md:pb-0`}>
        <ToastProvider>
          <OfflineBanner />
          <NetworkStatus />
          <MobileNav />
          {children}
          <Analytics />
        </ToastProvider>
      </body>
    </html>
  )
}
