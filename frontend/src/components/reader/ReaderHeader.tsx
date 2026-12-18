import { Link } from '@tanstack/react-router'
import { Brand } from '../layout/Brand'
import { SearchInput, type SearchResult } from '../ui/SearchInput'

type Props = {
  query: string
  onQueryChange: (q: string) => void
  results: SearchResult[]
  onSelectResult: (r: SearchResult) => void
  size: number
  onSizeChange: (n: number) => void
}

export function ReaderHeader({ query, onQueryChange, results, onSelectResult, size, onSizeChange }: Props) {
  return (
    <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-5 py-3">
      <Brand className="text-lg" />
      <SearchInput
        value={query}
        onChange={onQueryChange}
        results={results}
        onSelect={onSelectResult}
        placeholder="Search books or verses, e.g. John 3:16"
        className="mx-auto w-full max-w-md"
      />
      <div className="flex items-center gap-4 text-sm">
        <Link to="/books" className="hidden hover:underline sm:block">Book types</Link>
        <Link to="/plan" className="hover:underline">Reading plan</Link>
        <label htmlFor="size" className="hidden text-slate-500 sm:block">Text size</label>
        <input
          id="size"
          type="range"
          min={16}
          max={28}
          value={size}
          onChange={(e) => onSizeChange(Number(e.target.value))}
          className="hidden accent-amber-600 sm:block"
        />
      </div>
    </header>
  )
}