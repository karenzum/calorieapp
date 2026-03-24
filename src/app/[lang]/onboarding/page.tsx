import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '@/lib/i18n'
import OnboardingClient from './OnboardingClient'

export default async function OnboardingPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = await getDictionary(lang)
  return <OnboardingClient lang={lang} t={t} />
}
