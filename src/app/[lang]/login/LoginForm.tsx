'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { signIn } from '@/app/actions/auth'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import type { Dictionary } from '@/lib/i18n'

export default function LoginForm({
  lang,
  t,
}: {
  lang: string
  t: Dictionary
}) {
  const [state, action, pending] = useActionState<
    { error?: string } | undefined,
    FormData
  >(
    async (_prev, formData) => {
      formData.append('lang', lang)
      const result = await signIn(formData)
      return result ?? {}
    },
    undefined
  )

  return (
    <main className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <Link href={`/${lang}`} className="inline-flex items-center gap-2 mb-6">
            <span className="text-3xl">🔥</span>
            <span className="text-2xl font-bold gradient-text">CalorieAI</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-100">{t.auth.loginTitle}</h1>
          <p className="text-slate-500 text-sm mt-1">{t.auth.loginSubtitle}</p>
        </div>

        <div className="glass rounded-2xl p-8">
          <form action={action} className="flex flex-col gap-5">
            <Input
              label={t.auth.email}
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
            <Input
              label={t.auth.password}
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />

            {state?.error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-sm text-red-400">
                {state.error}
              </div>
            )}

            <Button type="submit" loading={pending} fullWidth size="lg">
              {t.auth.loginButton}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-6">
          {t.auth.noAccount}{' '}
          <Link href={`/${lang}/signup`} className="text-green-400 hover:text-green-300 font-medium">
            {t.auth.signupLink}
          </Link>
        </p>

        {/* Language switcher */}
        <div className="mt-4 flex justify-center gap-3">
          <Link href={`/en/login`} className={`text-xs px-3 py-1 rounded-lg border transition-all ${lang === 'en' ? 'border-green-500 text-green-400' : 'border-[#2d3f5c] text-slate-600 hover:text-slate-400'}`}>🇺🇸 EN</Link>
          <Link href={`/es/login`} className={`text-xs px-3 py-1 rounded-lg border transition-all ${lang === 'es' ? 'border-green-500 text-green-400' : 'border-[#2d3f5c] text-slate-600 hover:text-slate-400'}`}>🇲🇽 ES</Link>
        </div>
      </div>
    </main>
  )
}
