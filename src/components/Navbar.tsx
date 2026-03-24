'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Button from './ui/Button'
import type { Dictionary } from '@/lib/i18n'

export default function Navbar({ lang, t }: { lang: string; t: Dictionary }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const navLinks = [
    { href: `/${lang}/dashboard`, label: t.nav.dashboard, icon: '⚡' },
    { href: `/${lang}/recipes`, label: t.nav.recipes, icon: '🍽️' },
  ]

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push(`/${lang}/login`)
    router.refresh()
  }

  const otherLang = lang === 'en' ? 'es' : 'en'
  const otherLangHref = pathname.replace(`/${lang}/`, `/${otherLang}/`)
  const otherLangLabel = lang === 'en' ? '🇲🇽 ES' : '🇺🇸 EN'

  return (
    <nav className="sticky top-0 z-50 glass border-b border-[#2d3f5c]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href={`/${lang}/dashboard`} className="flex items-center gap-2">
          <span className="text-2xl">🔥</span>
          <span className="font-bold text-lg gradient-text">CalorieAI</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden sm:flex items-center gap-1">
          {navLinks.map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className={`
                flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${pathname.startsWith(href)
                  ? 'bg-green-500/15 text-green-400'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                }
              `}
            >
              <span>{icon}</span>
              {label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Link
            href={otherLangHref}
            className="text-xs px-2 py-1 rounded-lg border border-[#2d3f5c] text-slate-500 hover:text-slate-300 hover:border-[#3d5080] transition-all"
          >
            {otherLangLabel}
          </Link>
          <Button variant="ghost" size="sm" onClick={handleSignOut}>
            {t.nav.signOut}
          </Button>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 glass border-t border-[#2d3f5c] z-50">
        <div className="flex">
          {navLinks.map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className={`
                flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all
                ${pathname.startsWith(href) ? 'text-green-400' : 'text-slate-500'}
              `}
            >
              <span className="text-xl">{icon}</span>
              {label}
            </Link>
          ))}
          <Link
            href={otherLangHref}
            className="flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium text-slate-500"
          >
            <span className="text-xl">{lang === 'en' ? '🇲🇽' : '🇺🇸'}</span>
            {lang === 'en' ? 'ES' : 'EN'}
          </Link>
          <button
            onClick={handleSignOut}
            className="flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium text-slate-500"
          >
            <span className="text-xl">👋</span>
            {t.nav.signOut}
          </button>
        </div>
      </div>
    </nav>
  )
}
