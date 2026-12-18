type Option<T extends string> = { value: T; label: string }

type Props<T extends string> = {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  label: string
  className?: string
  tabClassName?: string
}

export function SegmentedTabs<T extends string>({ options, value, onChange, label, className = '', tabClassName = 'px-3 py-1.5' }: Props<T>) {
  return (
    <div role="tablist" aria-label={label} className={`rounded-md p-1 ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded ${tabClassName} ${value === o.value ? 'bg-white font-medium shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}