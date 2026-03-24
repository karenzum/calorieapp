'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { calculateCalories, type ActivityLevel, type Goal, type Gender } from '@/lib/calories'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card from '@/components/ui/Card'
import type { Dictionary } from '@/lib/i18n'

type Step = 1 | 2 | 3

interface FormData {
  age: string
  weightKg: string
  heightCm: string
  gender: Gender | ''
  activityLevel: ActivityLevel | ''
  goal: Goal | ''
}

export default function OnboardingClient({ lang, t }: { lang: string; t: Dictionary }) {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState<FormData>({
    age: '', weightKg: '', heightCm: '', gender: '', activityLevel: '', goal: '',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function handleChange(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const calories = form.age && form.weightKg && form.heightCm && form.gender && form.activityLevel && form.goal
    ? calculateCalories({
        age: Number(form.age), weightKg: Number(form.weightKg), heightCm: Number(form.heightCm),
        gender: form.gender as Gender, activityLevel: form.activityLevel as ActivityLevel, goal: form.goal as Goal,
      })
    : null

  async function handleSave() {
    if (!calories) return
    setSaving(true)
    setError('')
    try {
      const supabase = createClient()
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      if (authError) throw new Error(authError.message)
      if (!user) throw new Error('No authenticated session — please sign in again.')

      const { error: dbError } = await supabase.from('profiles').upsert({
        id: user.id,
        age: Number(form.age),
        weight_kg: Number(form.weightKg),
        height_cm: Number(form.heightCm),
        gender: form.gender,
        activity_level: form.activityLevel,
        goal: form.goal,
        calories_target: calories.target,
      })
      if (dbError) throw new Error(`DB error: ${dbError.message} (code: ${dbError.code})`)

      router.push(`/${lang}/dashboard`)
      router.refresh()
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else if (typeof err === 'object' && err !== null && 'message' in err) {
        setError(String((err as { message: unknown }).message))
      } else {
        setError('Unknown error — check the browser console for details.')
      }
    } finally {
      setSaving(false)
    }
  }


  const stepLabels = [t.onboarding.step1Label, t.onboarding.step2Label, t.onboarding.step3Label]
  const step1Valid = form.age && form.weightKg && form.heightCm && form.gender
  const step2Valid = form.activityLevel && form.goal

  const activityKeys: ActivityLevel[] = ['sedentary', 'light', 'moderate', 'active', 'very_active']
  const goalKeys: Goal[] = ['fat_loss', 'maintenance', 'muscle_gain']

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 w-full max-w-lg animate-fade-in">
        <div className="text-center mb-8">
          <span className="text-4xl">🎯</span>
          <h1 className="text-2xl font-bold text-slate-100 mt-3">{t.onboarding.title}</h1>
          <p className="text-slate-500 text-sm mt-1">{t.onboarding.subtitle}</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {stepLabels.map((label, i) => {
            const stepNum = (i + 1) as Step
            const isActive = stepNum === step
            const isDone = stepNum < step
            return (
              <div key={label} className="flex-1 flex flex-col gap-1.5">
                <div className={`h-1.5 rounded-full transition-all duration-300 ${isDone ? 'bg-green-500' : isActive ? 'bg-green-500/60' : 'bg-[#2d3f5c]'}`} />
                <span className={`text-xs font-medium ${isActive ? 'text-green-400' : isDone ? 'text-green-600' : 'text-slate-600'}`}>{label}</span>
              </div>
            )
          })}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <Card>
            <h2 className="text-lg font-semibold text-slate-100 mb-5">{t.onboarding.aboutYou}</h2>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label={t.onboarding.age} id="age" name="age" type="number" placeholder="25" min="10" max="100"
                  value={form.age} onChange={(e) => handleChange('age', e.target.value)} />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-300">{t.onboarding.gender}</label>
                  <div className="flex gap-2">
                    {(['male', 'female'] as Gender[]).map((g) => (
                      <button key={g} type="button" onClick={() => handleChange('gender', g)}
                        className={`flex-1 py-3 rounded-xl text-sm font-medium border transition-all ${form.gender === g ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-[#1a2540] border-[#2d3f5c] text-slate-400 hover:border-[#3d5080]'}`}>
                        {g === 'male' ? t.onboarding.male : t.onboarding.female}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label={t.onboarding.weight} id="weightKg" name="weightKg" type="number" placeholder="70" min="30" max="300" step="0.1"
                  value={form.weightKg} onChange={(e) => handleChange('weightKg', e.target.value)} />
                <Input label={t.onboarding.height} id="heightCm" name="heightCm" type="number" placeholder="175" min="100" max="250"
                  value={form.heightCm} onChange={(e) => handleChange('heightCm', e.target.value)} />
              </div>
              <Button onClick={() => setStep(2)} disabled={!step1Valid} fullWidth size="lg">{t.onboarding.continue}</Button>
            </div>
          </Card>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <Card>
            <h2 className="text-lg font-semibold text-slate-100 mb-5">{t.onboarding.activityTitle}</h2>
            <div className="flex flex-col gap-5">
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">{t.onboarding.activityLevel}</label>
                <div className="flex flex-col gap-2">
                  {activityKeys.map((key) => (
                    <button key={key} type="button" onClick={() => handleChange('activityLevel', key)}
                      className={`text-left px-4 py-3 rounded-xl text-sm border transition-all ${form.activityLevel === key ? 'bg-green-500/15 border-green-500 text-green-300' : 'bg-[#1a2540] border-[#2d3f5c] text-slate-400 hover:border-[#3d5080]'}`}>
                      {t.activity[key]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">{t.onboarding.yourGoal}</label>
                <div className="flex flex-col gap-2">
                  {goalKeys.map((key) => (
                    <button key={key} type="button" onClick={() => handleChange('goal', key)}
                      className={`text-left px-4 py-3 rounded-xl border transition-all ${form.goal === key ? 'bg-green-500/15 border-green-500' : 'bg-[#1a2540] border-[#2d3f5c] hover:border-[#3d5080]'}`}>
                      <div className={`text-sm font-semibold ${form.goal === key ? 'text-green-300' : 'text-slate-300'}`}>{t.goals[key]}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{t.goals[`${key}_desc` as keyof typeof t.goals]}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={() => setStep(1)} fullWidth size="lg">{t.onboarding.back}</Button>
                <Button onClick={() => setStep(3)} disabled={!step2Valid} fullWidth size="lg">{t.onboarding.seeResults}</Button>
              </div>
            </div>
          </Card>
        )}

        {/* Step 3 */}
        {step === 3 && calories && (
          <div className="flex flex-col gap-4">
            <Card gradient>
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">🎉</div>
                <h2 className="text-xl font-bold text-slate-100">{t.onboarding.resultsTitle}</h2>
                <p className="text-slate-500 text-sm mt-1">{t.onboarding.resultsSubtitle}</p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center mb-4">
                <div className="text-sm text-green-400 font-medium mb-1">
                  {t.onboarding.dailyTarget} — {t.goals[form.goal as Goal]}
                </div>
                <div className="text-5xl font-extrabold text-green-400 mb-1 animate-pulse-glow">{calories.target.toLocaleString()}</div>
                <div className="text-green-600 text-sm">{t.onboarding.kcalDay}</div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: t.onboarding.bmr, val: calories.bmr, sub: t.onboarding.atRest },
                  { label: t.onboarding.maintenance, val: calories.maintenance, sub: t.onboarding.tdee },
                  { label: form.goal === 'fat_loss' ? t.onboarding.deficit : t.onboarding.surplus,
                    val: form.goal === 'fat_loss' ? calories.deficit : calories.surplus,
                    sub: form.goal === 'fat_loss' ? '−500 kcal' : '+300 kcal' },
                ].map(({ label, val, sub }) => (
                  <div key={label} className="bg-[#1a2540] rounded-xl p-3">
                    <div className="text-base font-bold text-slate-100">{val.toLocaleString()}</div>
                    <div className="text-xs text-slate-400 font-medium">{label}</div>
                    <div className="text-xs text-slate-600">{sub}</div>
                  </div>
                ))}
              </div>
            </Card>
            {error && <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-sm text-red-400">{error}</div>}
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(2)} fullWidth size="lg">{t.onboarding.back}</Button>
              <Button onClick={handleSave} loading={saving} fullWidth size="lg">{t.onboarding.saveButton}</Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
