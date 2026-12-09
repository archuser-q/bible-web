import type { Testament } from '../../data/bible'
import { SegmentedTabs } from '../ui/SegmentedTabs'

type Props = {
  tab: Testament
  onTabChange: (t: Testament) => void
  books: string[]
  query: string
  activeBook: string
}

export function BookSidebar({ tab, onTabChange, books, query, activeBook }: Props) {
  return (
    <aside className="hidden overflow-y-auto border-r border-slate-200 bg-white p-4 md:block">
      <SegmentedTabs
        label="Testament"
        value={tab}
        onChange={onTabChange}
        options={[
          { value: 'old', label: 'Old Testament' },
          { value: 'new', label: 'New Testament' },
        ]}
        className="mb-4 grid grid-cols-2 bg-slate-100 text-xs"
        tabClassName="px-2 py-1.5"
      />
      <ul className="space-y-1 text-sm">
        {books.map((b) => (
          <li key={b}>
            <button className={`w-full rounded px-3 py-2 text-left ${b === activeBook ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}>
              {b}
            </button>
          </li>
        ))}
        {books.length === 0 && <li className="px-3 py-2 text-slate-500">No books match “{query}”.</li>}
      </ul>
    </aside>
  )
}