import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/read')({ component: Reader })

// Mock data
const testaments = {
  old: ['Genesis', 'Exodus', 'Psalms', 'Proverbs', 'Isaiah'],
  new: ['Matthew', 'John', 'Acts', 'Romans', 'Revelation'],
}
type Testament = keyof typeof testaments
const chapter = {
  book: 'John',
  number: 3,
  totalChapters: 21,
  verses: [
    { n: 1, text: 'There was a man of the Pharisees, named Nicodemus, a ruler of the Jews:' },
    { n: 14, text: 'And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up:' },
    { n: 15, text: 'That whosoever believeth in him should not perish, but have eternal life.' },
    { n: 16, text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.' },
    { n: 17, text: 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.' },
    { n: 18, text: 'He that believeth on him is not condemned: but he that believeth not is condemned already, because he hath not believed in the name of the only begotten Son of God.' },
  ],
}

// "John 3:1, 14-16"
function formatRef(book: string, chapterNo: number, nums: number[]) {
  const groups: number[][] = []
  for (const n of [...nums].sort((x, y) => x - y)) {
    const g = groups[groups.length - 1]
    if (g && n === g[g.length - 1] + 1) g.push(n)
    else groups.push([n])
  }
  const parts = groups.map((g) => (g.length > 1 ? `${g[0]}-${g[g.length - 1]}` : `${g[0]}`))
  return `${book} ${chapterNo}:${parts.join(', ')}`
}

const suggestions = ['Context of this verse', 'Explain key words', 'Related verses']

const colors = {
  green: { bg: 'bg-green-200', dot: 'bg-green-500', label: 'Green' },
  blue: { bg: 'bg-sky-200', dot: 'bg-sky-500', label: 'Blue' },
  yellow: { bg: 'bg-yellow-200', dot: 'bg-yellow-400', label: 'Yellow' },
  red: { bg: 'bg-red-200', dot: 'bg-red-500', label: 'Red' },
}
type Color = keyof typeof colors

function Reader() {
  const [selected, setSelected] = useState<number[]>([])
  const [highlights, setHighlights] = useState<Record<number, Color>>({})
  const [copied, setCopied] = useState(false)
  const [size, setSize] = useState(20)
  const [tab, setTab] = useState<Testament>('new')
  const [query, setQuery] = useState('')
  const books = testaments[tab].filter((b) => b.toLowerCase().includes(query.trim().toLowerCase()))

  const picked = chapter.verses.filter((v) => selected.includes(v.n))
  const lastPicked = selected.length ? Math.max(...selected) : null
  const ref = formatRef(chapter.book, chapter.number, selected)

  const toggleVerse = (n: number) =>
    setSelected((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n].sort((a, b) => a - b)))

  const copySelection = async () => {
    try {
      await navigator.clipboard.writeText(`“${picked.map((v) => v.text).join(' ')}” — ${ref}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard unavailable
    }
  }
  const applyColor = (c: Color) =>
    setHighlights((h) => {
      const next = { ...h }
      for (const n of selected) next[n] = c
      return next
    })
  const clearColors = () =>
    setHighlights((h) => {
      const next = { ...h }
      for (const n of selected) delete next[n]
      return next
    })

  return (
    <div className="flex h-screen flex-col bg-slate-50 text-slate-900">
      <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-5 py-3">
        <Link to="/" className="font-serif text-lg font-semibold">Lumen</Link>
        <div className="relative mx-auto w-full max-w-md">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden>
            <circle cx="9" cy="9" r="6" />
            <path d="m14 14 4 4" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search books or verses"
            placeholder="Search books or verses, e.g. John 3:16"
            className="w-full rounded-full border border-slate-300 bg-slate-50 py-2 pl-9 pr-14 text-sm placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-300 px-1.5 text-xs text-slate-400">Ctrl K</kbd>
        </div>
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
            onChange={(e) => setSize(Number(e.target.value))}
            className="hidden accent-amber-600 sm:block"
          />
        </div>
      </header>

      <div className="grid min-h-0 flex-1 md:grid-cols-[200px_1fr_340px]">
        <aside className="hidden overflow-y-auto border-r border-slate-200 bg-white p-4 md:block">
          <div role="tablist" aria-label="Testament" className="mb-4 grid grid-cols-2 rounded-md bg-slate-100 p-1 text-xs font-medium">
            {(['old', 'new'] as const).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`rounded px-2 py-1.5 ${tab === t ? 'bg-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
              >
                {t === 'old' ? 'Old Testament' : 'New Testament'}
              </button>
            ))}
          </div>
          <ul className="space-y-1 text-sm">
            {books.map((b) => (
              <li key={b}>
                <button
                  className={`w-full rounded px-3 py-2 text-left ${
                    b === chapter.book ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'
                  }`}
                >
                  {b}
                </button>
              </li>
            ))}
            {books.length === 0 && <li className="px-3 py-2 text-slate-500">No books match “{query}”.</li>}
          </ul>
        </aside>

        <main className="overflow-y-auto px-6 py-10">
          <article className="mx-auto max-w-[62ch]">
            <h1 className="text-center font-serif text-4xl font-semibold">{chapter.book}</h1>
            <p className="mb-10 mt-1 text-center text-sm tracking-wide text-slate-500">
              Chapter {chapter.number} of {chapter.totalChapters}
            </p>
            <div className="font-serif" style={{ fontSize: size, lineHeight: 1.9 }}>
              {chapter.verses.map((v) => {
                const hl = highlights[v.n]
                const isSelected = selected.includes(v.n)
                return (
                  <div key={v.n} className="mb-2">
                    <p>
                      <button
                        onClick={() => toggleVerse(v.n)}
                        aria-pressed={isSelected}
                        className={`rounded px-1 text-left transition-colors ${hl ? colors[hl].bg : 'hover:bg-slate-200/70'} ${
                          isSelected ? 'underline decoration-slate-500 decoration-dashed decoration-2 underline-offset-4' : ''
                        }`}
                      >
                        <sup className="mr-1.5 font-sans text-xs font-semibold text-amber-700">{v.n}</sup>
                        {v.text}
                      </button>
                    </p>
                    {v.n === lastPicked && (
                      <div
                        role="toolbar"
                        aria-label="Verse actions"
                        className="mt-1 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 font-sans text-sm shadow-md"
                      >
                        <button onClick={copySelection} className="rounded px-3 py-1.5 hover:bg-slate-100">
                          {copied ? 'Copied!' : 'Copy'}
                        </button>
                        <span className="mx-1 h-5 w-px bg-slate-200" aria-hidden />
                        {(Object.keys(colors) as Color[]).map((c) => {
                          const active = selected.every((n) => highlights[n] === c)
                          return (
                            <button
                              key={c}
                              onClick={() => applyColor(c)}
                              aria-label={`Highlight ${colors[c].label}`}
                              aria-pressed={active}
                              className={`grid size-7 place-items-center rounded-full hover:bg-slate-100 ${active ? 'bg-slate-100' : ''}`}
                            >
                              <span className={`size-4 rounded-full ${colors[c].dot}`} />
                            </button>
                          )
                        })}
                        {selected.some((n) => highlights[n]) && (
                          <button
                            onClick={clearColors}
                            aria-label="Remove highlight"
                            className="ml-1 rounded px-2 py-1.5 text-xs text-slate-500 hover:bg-slate-100"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </article>
        </main>

        <aside className="hidden flex-col border-l border-slate-200 bg-white md:flex">
          {selected.length === 0 ? (
            <div className="grid flex-1 place-items-center p-8 text-center text-sm text-slate-500">
              <p>Select one or more verses to ask a question about them.</p>
            </div>
          ) : (
            <>
          <div className="border-b border-slate-200 p-4">
            <p className="text-sm text-slate-500">Asking about</p>
            <p className="font-serif font-semibold">{ref}</p>
            <p className="mt-1 line-clamp-2 font-serif text-sm text-slate-500">{picked.map((v) => v.text).join(' ')}</p>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
            <div className="ml-8 rounded-lg bg-slate-900 p-3 text-white">What does “everlasting life” mean here?</div>
            <div className="mr-8 rounded-lg bg-slate-100 p-3">
              In John&apos;s Gospel, “everlasting life” is the life of God himself, beginning when a person believes rather than only lasting forever. See also John 17:3.
            </div>
          </div>
          <div className="border-t border-slate-200 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button key={s} className="rounded-full border border-slate-300 px-3 py-1 text-xs hover:bg-slate-100">
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                aria-label="Your question"
                placeholder="Ask about this verse"
                className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <button className="rounded-md bg-amber-600 px-4 text-sm font-medium text-white hover:bg-amber-700">Send</button>
            </div>
          </div>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}