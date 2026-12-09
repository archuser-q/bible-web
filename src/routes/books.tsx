import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { categories } from '../data/bookTypes'
import { SiteHeader } from '../components/layout/SiteHeader'
import { CategoryCard } from '../components/books/CategoryCard'
import { SegmentedTabs } from '../components/ui/SegmentedTabs'

export const Route = createFileRoute('/books')({ component: BookTypes })

type Filter = 'All' | 'Old Testament' | 'New Testament'
const filters: { value: Filter; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Old Testament', label: 'Old Testament' },
  { value: 'New Testament', label: 'New Testament' },
]

function BookTypes() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = categories.filter((c) => filter === 'All' || c.testament === filter)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader current="books" />

      <main className="mx-auto max-w-5xl px-6 pb-20">
        <div className="py-8">
          <h1 className="font-serif text-3xl font-semibold md:text-4xl">Types of books</h1>
          <p className="mt-3 max-w-xl text-slate-600">
            The Bible is a library of 66 books in different styles. Knowing what kind of book you are reading changes how you read it.
          </p>
          <SegmentedTabs
            label="Testament"
            options={filters}
            value={filter}
            onChange={setFilter}
            className="mt-6 inline-flex bg-slate-200/70 text-sm"
            tabClassName="px-4 py-1.5"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {shown.map((c) => (
            <CategoryCard key={c.name} category={c} />
          ))}
        </div>
      </main>
    </div>
  )
}