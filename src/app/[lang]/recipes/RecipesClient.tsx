'use client'

import { useState, useMemo } from 'react'
import Navbar from '@/components/Navbar'
import Card from '@/components/ui/Card'
import { recipes } from '@/lib/recipes'
import type { Dictionary } from '@/lib/i18n'

type Filter = 'all' | 'low' | 'medium' | 'high'

const TAG_COLORS: Record<string, string> = {
  'high-protein': 'bg-green-500/15 text-green-400',
  'low-carb':     'bg-blue-500/15 text-blue-400',
  'low-cal':      'bg-emerald-500/15 text-emerald-400',
  'low-fat':      'bg-cyan-500/15 text-cyan-400',
  vegan:          'bg-violet-500/15 text-violet-400',
  breakfast:      'bg-yellow-500/15 text-yellow-400',
  lunch:          'bg-orange-500/15 text-orange-400',
  dinner:         'bg-red-500/15 text-red-400',
  snack:          'bg-pink-500/15 text-pink-400',
  'meal-prep':    'bg-indigo-500/15 text-indigo-400',
  'muscle-gain':  'bg-green-600/15 text-green-300',
  'omega-3':      'bg-teal-500/15 text-teal-400',
  'healthy-fats': 'bg-amber-500/15 text-amber-400',
  quick:          'bg-rose-500/15 text-rose-400',
  'budget-friendly': 'bg-lime-500/15 text-lime-400',
}

function RecipeCard({ recipe, t }: { recipe: typeof recipes[0]; t: Dictionary }) {
  const [expanded, setExpanded] = useState(false)
  const calColor = recipe.calories < 350 ? 'text-emerald-400' : recipe.calories < 500 ? 'text-yellow-400' : 'text-orange-400'

  return (
    <div className="glass rounded-2xl p-5 card-hover flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{recipe.emoji}</span>
          <div>
            <h3 className="font-semibold text-slate-100 text-sm leading-tight">{recipe.name}</h3>
            <span className="text-xs text-slate-500">⏱ {recipe.prepMinutes} {t.recipes.min}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className={`text-xl font-extrabold ${calColor}`}>{recipe.calories}</div>
          <div className="text-xs text-slate-600">kcal</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { label: t.recipes.protein, value: recipe.proteinG, color: 'text-green-400' },
          { label: t.recipes.carbs,   value: recipe.carbsG,   color: 'text-yellow-400' },
          { label: t.recipes.fat,     value: recipe.fatG,     color: 'text-orange-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-[#1a2540] rounded-lg py-2">
            <div className={`text-sm font-bold ${color}`}>{value}g</div>
            <div className="text-xs text-slate-600">{label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {recipe.tags.slice(0, 3).map((tag) => (
          <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] ?? 'bg-slate-500/15 text-slate-400'}`}>
            {tag}
          </span>
        ))}
      </div>

      {!expanded && (
        <button onClick={() => setExpanded(true)} className="text-xs text-green-400 hover:text-green-300 font-medium text-left transition-colors">
          {t.recipes.viewRecipe}
        </button>
      )}
      {expanded && (
        <div className="flex flex-col gap-4 pt-2 border-t border-[#2d3f5c]">
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{t.recipes.ingredients}</h4>
            <ul className="flex flex-col gap-1">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="text-xs text-slate-400 flex gap-2"><span className="text-green-500 mt-0.5">•</span>{ing}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{t.recipes.preparation}</h4>
            <ol className="flex flex-col gap-1.5">
              {recipe.steps.map((step, i) => (
                <li key={i} className="text-xs text-slate-400 flex gap-2">
                  <span className="text-green-500 font-bold shrink-0">{i + 1}.</span>{step}
                </li>
              ))}
            </ol>
          </div>
          <button onClick={() => setExpanded(false)} className="text-xs text-slate-600 hover:text-slate-400 transition-colors">{t.recipes.collapse}</button>
        </div>
      )}
    </div>
  )
}

export default function RecipesClient({ lang, t }: { lang: string; t: Dictionary }) {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const filterOptions: { id: Filter; label: string; desc: string }[] = [
    { id: 'all',    label: t.recipes.filterAll,    desc: t.recipes.filterAllDesc },
    { id: 'low',    label: t.recipes.filterLow,    desc: t.recipes.filterLowDesc },
    { id: 'medium', label: t.recipes.filterMedium, desc: t.recipes.filterMediumDesc },
    { id: 'high',   label: t.recipes.filterHigh,   desc: t.recipes.filterHighDesc },
  ]

  const filtered = useMemo(() => recipes.filter((r) => {
    const matchesFilter = activeFilter === 'all' ? true
      : activeFilter === 'low' ? r.calories < 400
      : activeFilter === 'medium' ? r.calories >= 400 && r.calories <= 550
      : r.calories > 550
    const matchesSearch = search.trim() === '' ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.includes(search.toLowerCase()))
    return matchesFilter && matchesSearch
  }), [activeFilter, search])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar lang={lang} t={t} />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 pb-24 sm:pb-8">
        <div className="animate-fade-in">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">🍽️ {t.recipes.title}</h1>
            <p className="text-slate-500 mt-1">{recipes.length} {t.recipes.subtitle}</p>
          </div>

          <input type="text" placeholder={t.recipes.searchPlaceholder} value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mb-6 px-4 py-3 rounded-xl bg-[#1a2540] border border-[#2d3f5c] text-slate-100 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all" />

          <div className="flex flex-wrap gap-2 mb-8">
            {filterOptions.map(({ id, label, desc }) => (
              <button key={id} onClick={() => setActiveFilter(id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  activeFilter === id ? 'bg-green-500/20 border-green-500 text-green-300' : 'bg-[#1a2540] border-[#2d3f5c] text-slate-400 hover:border-[#3d5080] hover:text-slate-300'
                }`}>
                {label}<span className="ml-1.5 text-xs opacity-60">{desc}</span>
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-600 mb-4">
            {t.recipes.showing} {filtered.length} {filtered.length !== 1 ? t.recipes.recipes : t.recipes.recipe}
          </p>

          {filtered.length === 0 ? (
            <Card className="text-center py-12">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-slate-500">{t.recipes.noResults}</p>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} t={t} />)}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
