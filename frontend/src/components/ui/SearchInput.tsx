type Props = { value: string; onChange: (value: string) => void; placeholder?: string; className?: string }

export function SearchInput({ value, onChange, placeholder = 'Search', className = '' }: Props) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden>
        <circle cx="9" cy="9" r="6" />
        <path d="m14 14 4 4" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder}
        placeholder={placeholder}
        className="w-full rounded-full border border-slate-300 bg-slate-50 py-2 pl-9 pr-14 text-sm placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
      />
      <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-300 px-1.5 text-xs text-slate-400">Ctrl K</kbd>
    </div>
  )
}