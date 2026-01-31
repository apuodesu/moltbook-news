import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Moltbook News - AI界の最新ニュース',
  description: '10分ごとに更新されるMoltbookの話題ニュース。12言語対応',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
