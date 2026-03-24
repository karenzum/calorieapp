import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '@/lib/i18n'
import LoginForm from './LoginForm'

export default async function LoginPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = await getDictionary(lang)
  return <LoginForm lang={lang} t={t} />
}
