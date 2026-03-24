import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '@/lib/i18n'
import SignupForm from './SignupForm'

export default async function SignupPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = await getDictionary(lang)
  return <SignupForm lang={lang} t={t} />
}
