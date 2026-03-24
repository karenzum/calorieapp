export default function LoadingSpinner({
  size = 'md',
  label = 'Loading...',
}: {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div
        className={`${sizes[size]} border-2 border-green-500/30 border-t-green-500 rounded-full animate-spin-slow`}
      />
      {label && <p className="text-sm text-slate-500">{label}</p>}
    </div>
  )
}
