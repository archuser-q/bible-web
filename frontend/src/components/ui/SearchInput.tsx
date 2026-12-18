import { useEffect, useRef, useState } from 'react'

export type SearchResult = {
  id: string
  kind: 'book' | 'verse'
  title: string
  subtitle?: string
}

type Props = {
  value: string
  onChange: (value: string) => void
  results: SearchResult[]
  onSelect: (result: SearchResult) => void
  placeholder?: string
  className?: string
}

export function SearchInput({ value, onChange, results, onSelect, placeholder = 'Search', className = '' }: Props) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const hasQuery = value.trim().length > 0
  const showDropdown = open && hasQuery

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const container = containerRef.current
      if (container && !container.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      const isShortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'
      if (!isShortcut) return
      e.preventDefault()
      inputRef.current?.focus()
      setOpen(true)
    }
    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    setActiveIndex(0)
  }, [value])

  const pick = (result: SearchResult) => {
    onSelect(result)
    setOpen(false)
    inputRef.current?.blur()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false)
      return
    }
    if (!showDropdown || results.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const result = results[activeIndex]
      if (result) pick(result)
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* svg icon giữ nguyên */}
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-expanded={showDropdown}
        aria-controls="search-results"
        aria-label={placeholder}
        placeholder={placeholder}
        className="...giữ nguyên class cũ..."
      />
      {/* <kbd> giữ nguyên */}

      {showDropdown && (
        <ul
          id="search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg"
        >
          {results.map((r, index) => (
            <li key={r.id} role="option" aria-selected={index === activeIndex}>
              <button
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => pick(r)}
                className={`flex w-full items-start gap-3 px-4 py-2 text-left text-sm ${index === activeIndex ? 'bg-slate-100' : ''}`}
              >
                <span className="mt-0.5 shrink-0 rounded bg-slate-200 px-1.5 text-[10px] font-semibold uppercase text-slate-600">
                  {r.kind}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium">{r.title}</span>
                  {r.subtitle && <span className="block truncate text-xs text-slate-500">{r.subtitle}</span>}
                </span>
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="px-4 py-3 text-sm text-slate-500">No results for “{value}”.</li>}
        </ul>
      )}
    </div>
  )
}