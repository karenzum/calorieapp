import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '@/lib/i18n'
import RecipesClient from './RecipesClient'

export default async function RecipesPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = await getDictionary(lang)
  return <RecipesClient lang={lang} t={t} />
}
