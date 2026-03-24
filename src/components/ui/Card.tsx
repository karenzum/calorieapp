import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  gradient?: boolean
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
}

const paddings = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export default function Card({
  children,
  className = '',
  gradient = false,
  hover = false,
  padding = 'md',
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-[#2d3f5c]
        ${gradient ? 'bg-gradient-to-br from-[#1a2f28] to-[#1e293b]' : 'bg-[#1e293b]'}
        ${hover ? 'card-hover cursor-pointer' : ''}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
