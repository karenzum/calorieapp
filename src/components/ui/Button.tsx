'use client'

import React from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  fullWidth?: boolean
  children: React.ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0f172a] disabled:opacity-50 disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-green-500 to-green-400 text-white hover:from-green-400 hover:to-green-300 focus:ring-green-500 shadow-lg shadow-green-900/30 hover:shadow-green-800/40 active:scale-[0.98]',
  secondary:
    'bg-[#1e293b] border border-[#2d3f5c] text-slate-100 hover:bg-[#253349] focus:ring-slate-500 active:scale-[0.98]',
  ghost:
    'bg-transparent text-slate-300 hover:text-white hover:bg-white/5 focus:ring-slate-500',
  danger:
    'bg-red-600/20 border border-red-500/40 text-red-400 hover:bg-red-600/30 focus:ring-red-500',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin-slow" />
      )}
      {children}
    </button>
  )
}
