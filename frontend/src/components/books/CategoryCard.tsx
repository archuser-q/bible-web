import { Link } from '@tanstack/react-router'
import type { Category } from '../../data/bookTypes'

export function CategoryCard({ category: c }: { category: Category }) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{c.testament}</span>
        <span>{c.books.length} {c.books.length === 1 ? 'entry' : 'entries'}</span>
      </div>
      <h2 className="mt-2 font-serif text-xl font-semibold">{c.name}</h2>
      <p className="mt-1 text-sm text-slate-500">{c.summary}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">{c.meaning}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {c.books.map((b) => (
          <li key={b}>
            <Link to="/read" className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs hover:bg-amber-100">
              {b}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}