import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { Brand } from './Brand'

type Page = 'books' | 'plan'

// `current` hides the link to the page you are already on; `children` adds extra nav items first.
export function SiteHeader({ current, children }: { current?: Page; children?: ReactNode }) {
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
      <Brand />
      <nav className="flex items-center gap-6 text-sm">
        {children}
        {current !== 'books' && <Link to="/books" className="hover:underline">Book types</Link>}
        {current !== 'plan' && <Link to="/plan" className="hover:underline">Reading plan</Link>}
        <Link to="/read" className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
          Open Bible
        </Link>
      </nav>
    </header>
  )
}