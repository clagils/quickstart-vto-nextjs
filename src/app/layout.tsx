import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vitraun VTO — Next.js',
  description: 'Vitraun Virtual Try-On quickstart with Next.js App Router',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  )
}
