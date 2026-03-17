import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/components/LenisProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'ASF Health & Fitness | Performance for Entrepreneurs',
  description: 'Built for entrepreneurs and business leaders to sustain success through health and fitness.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased text-dark bg-white`}>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  )
}
