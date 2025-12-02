import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "India's Burger Market Opportunity",
  description: 'Market analysis and roll-up opportunity presentation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
