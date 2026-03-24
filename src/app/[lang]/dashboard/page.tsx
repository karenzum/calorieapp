import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { calculateCalories, type ActivityLevel, type Goal, type Gender } from '@/lib/calories'
import { getDictionary, hasLocale } from '@/lib/i18n'
import Navbar from '@/components/Navbar'
import Card from '@/components/ui/Card'
import Link from 'next/link'

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = await getDictionary(lang)

  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) redirect(`/${lang}/login`)

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) redirect(`/${lang}/onboarding`)

  const calories = calculateCalories({
    age: profile.age,
    weightKg: profile.weight_kg,
    heightCm: profile.height_cm,
    gender: profile.gender as Gender,
    activityLevel: profile.activity_level as ActivityLevel,
    goal: profile.goal as Goal,
  })

  const goal = profile.goal as Goal
  const goalEmoji: Record<Goal, string> = { fat_loss: '🔥', maintenance: '⚖️', muscle_gain: '💪' }
  const goalColor: Record<Goal, string> = {
    fat_loss: 'text-orange-400', maintenance: 'text-blue-400', muscle_gain: 'text-green-400',
  }
  const goalModeKeys: Record<Goal, keyof typeof t.goals> = {
    fat_loss: 'fat_loss_mode', maintenance: 'maintenance_mode', muscle_gain: 'muscle_gain_mode',
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar lang={lang} t={t} />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 pb-24 sm:pb-8">
        <div className="animate-fade-in">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">{t.dashboard.greeting} 👋</h1>
            <p className="text-slate-500 mt-1">{t.dashboard.overview}</p>
          </div>

          {/* Hero card */}
          <div className="relative overflow-hidden rounded-2xl mb-6 p-8 text-center"
            style={{ background: 'linear-gradient(135deg, #0d2b1a 0%, #1a3a28 50%, #1e293b 100%)', border: '1px solid rgba(34,197,94,0.2)' }}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className={`text-sm font-medium mb-2 ${goalColor[goal]}`}>
                {goalEmoji[goal]} {t.goals[goalModeKeys[goal]]}
              </div>
              <div className="text-6xl font-extrabold text-white mb-2 animate-pulse-glow"
                style={{ textShadow: '0 0 40px rgba(34,197,94,0.4)' }}>
                {calories.target.toLocaleString()}
              </div>
              <div className="text-slate-400 text-sm">{t.dashboard.dailyCalories}</div>
              <p className="text-slate-600 text-xs mt-3">{t.goals[`${goal}_desc` as keyof typeof t.goals]}</p>
            </div>
          </div>

          {/* Breakdown */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { icon: '💤', label: t.onboarding.bmr, value: calories.bmr, desc: t.onboarding.atRest },
              { icon: '⚡', label: t.onboarding.maintenance, value: calories.maintenance, desc: 'TDEE' },
              {
                icon: goal === 'fat_loss' ? '📉' : '📈',
                label: goal === 'fat_loss' ? t.onboarding.deficit : t.onboarding.surplus,
                value: goal === 'fat_loss' ? calories.deficit : calories.surplus,
                desc: goal === 'fat_loss' ? '−500 kcal' : '+300 kcal',
              },
            ].map(({ icon, label, value, desc }) => (
              <Card key={label} className="text-center">
                <div className="text-2xl mb-2">{icon}</div>
                <div className="text-xl font-bold text-slate-100">{value.toLocaleString()}</div>
                <div className="text-xs text-slate-400 font-medium">{label}</div>
                <div className="text-xs text-slate-600 mt-0.5">{desc}</div>
              </Card>
            ))}
          </div>

          {/* Profile + recipes */}
          <div className="grid sm:grid-cols-2 gap-6">
            <Card>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">📋 {t.dashboard.profile}</h2>
              <div className="flex flex-col gap-3">
                {[
                  { label: t.dashboard.age, value: `${profile.age} ${t.dashboard.years}` },
                  { label: t.dashboard.weight, value: `${profile.weight_kg} kg` },
                  { label: t.dashboard.height, value: `${profile.height_cm} cm` },
                  { label: t.dashboard.gender, value: profile.gender === 'male' ? t.dashboard.male : t.dashboard.female },
                  { label: t.dashboard.activity, value: t.activity[profile.activity_level as ActivityLevel].split('(')[0].trim() },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-[#2d3f5c] last:border-0">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="text-sm font-medium text-slate-200">{value}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card gradient>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">🍽️ {t.dashboard.recipeSection}</h2>
              <p className="text-slate-500 text-sm mb-4">
                {t.dashboard.recipeText}{' '}
                <span className="text-green-400 font-medium">{calories.target.toLocaleString()}</span>{' '}
                {t.dashboard.recipeText2}
              </p>
              <Link href={`/${lang}/recipes`}
                className="flex items-center justify-between w-full px-4 py-3 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-sm font-medium hover:bg-green-500/20 transition-all">
                {t.dashboard.browseRecipes}<span>→</span>
              </Link>
              <div className="mt-4 pt-4 border-t border-[#2d3f5c]">
                <Link href={`/${lang}/onboarding`} className="text-xs text-slate-600 hover:text-slate-400 transition-colors">
                  {t.dashboard.updateProfile}
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
