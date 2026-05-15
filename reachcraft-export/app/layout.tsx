import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReachCraft — AI Cold Outreach Personalizer',
  description: 'Generate hyper-personalized cold messages in seconds.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
