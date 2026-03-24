import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '@/lib/i18n'

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = await getDictionary(lang)

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center max-w-2xl animate-fade-in">
        <div className="text-6xl mb-6">🔥</div>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
          <span className="gradient-text">CalorieAI</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-400 mb-10 leading-relaxed">
          {t.landing.tagline}{' '}
          <span className="text-slate-200 font-medium">{t.landing.taglineHighlight}</span>.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/${lang}/signup`}
            className="px-8 py-4 rounded-xl font-bold text-white gradient-brand hover:opacity-90 transition-all shadow-lg shadow-green-900/30 active:scale-[0.98]"
          >
            {t.landing.cta}
          </Link>
          <Link
            href={`/${lang}/login`}
            className="px-8 py-4 rounded-xl font-bold text-slate-300 bg-[#1e293b] border border-[#2d3f5c] hover:bg-[#253349] transition-all"
          >
            {t.landing.signIn} →
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: '⚡', label: t.landing.feature1 },
            { icon: '🎯', label: t.landing.feature2 },
            { icon: '🍽️', label: t.landing.feature3 },
          ].map(({ icon, label }) => (
            <div key={label} className="glass rounded-xl p-4">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-xs text-slate-400 font-medium">{label}</div>
            </div>
          ))}
        </div>

        {/* Language switcher */}
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/en"
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${lang === 'en' ? 'border-green-500 text-green-400 bg-green-500/10' : 'border-[#2d3f5c] text-slate-500 hover:text-slate-300'}`}
          >
            🇺🇸 English
          </Link>
          <Link
            href="/es"
            className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${lang === 'es' ? 'border-green-500 text-green-400 bg-green-500/10' : 'border-[#2d3f5c] text-slate-500 hover:text-slate-300'}`}
          >
            🇲🇽 Español
          </Link>
        </div>
      </div>
    </main>
  )
}
