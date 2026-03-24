export type ActivityLevel =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active'
  | 'very_active'

export type Goal = 'fat_loss' | 'maintenance' | 'muscle_gain'

export type Gender = 'male' | 'female'

export interface CalorieProfile {
  age: number
  weightKg: number
  heightCm: number
  gender: Gender
  activityLevel: ActivityLevel
  goal: Goal
}

export interface CalorieTargets {
  bmr: number
  maintenance: number
  deficit: number
  surplus: number
  target: number
}

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
}

/**
 * Mifflin-St Jeor equation for BMR
 * Male:   (10 × weight_kg) + (6.25 × height_cm) − (5 × age) + 5
 * Female: (10 × weight_kg) + (6.25 × height_cm) − (5 × age) − 161
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: Gender
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age
  return Math.round(gender === 'male' ? base + 5 : base - 161)
}

export function calculateCalories(profile: CalorieProfile): CalorieTargets {
  const bmr = calculateBMR(
    profile.weightKg,
    profile.heightCm,
    profile.age,
    profile.gender
  )
  const maintenance = Math.round(bmr * ACTIVITY_MULTIPLIERS[profile.activityLevel])
  const deficit = Math.round(maintenance - 500)
  const surplus = Math.round(maintenance + 300)

  let target: number
  switch (profile.goal) {
    case 'fat_loss':
      target = deficit
      break
    case 'muscle_gain':
      target = surplus
      break
    default:
      target = maintenance
  }

  return { bmr, maintenance, deficit, surplus, target }
}

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'Sedentary (little or no exercise)',
  light: 'Lightly active (1–3 days/week)',
  moderate: 'Moderately active (3–5 days/week)',
  active: 'Very active (6–7 days/week)',
  very_active: 'Extra active (physical job or twice/day)',
}

export const GOAL_LABELS: Record<Goal, string> = {
  fat_loss: 'Fat Loss',
  maintenance: 'Maintenance',
  muscle_gain: 'Muscle Gain',
}

export const GOAL_DESCRIPTIONS: Record<Goal, string> = {
  fat_loss: '500 kcal deficit — gradual, sustainable fat loss (~0.5kg/week)',
  maintenance: 'Eat at your TDEE — maintain your current weight',
  muscle_gain: '300 kcal surplus — lean muscle building',
}
