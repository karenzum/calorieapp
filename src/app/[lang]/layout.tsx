import type { Metadata } from 'next'
import '../globals.css'

export const metadata: Metadata = {
  title: 'CalorieAI — Track Your Nutrition Goals',
  description:
    'Calculate your daily calorie needs with the Mifflin-St Jeor equation and discover simple, delicious recipes matched to your goals.',
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }]
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  )
}
