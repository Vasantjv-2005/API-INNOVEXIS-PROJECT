import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/contexts/theme-context'
import { NotificationProvider } from '@/contexts/notification-context'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'MeterFlow - API Platform',
  description: 'Production-level SaaS API platform for managing keys, testing endpoints, and analytics',
  icons: {
    icon: '/api-technology-icon-white-vector_116137-3827.avif',
    apple: '/api-technology-icon-white-vector_116137-3827.avif',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background">
        <ThemeProvider>
          <NotificationProvider>
            <div className="gradient-blur gradient-1"></div>
            <div className="gradient-blur gradient-2"></div>
            <div className="relative z-10">
              {children}
            </div>
          </NotificationProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
