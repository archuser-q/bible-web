import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/books')({ component: BookTypes })

type Testament = 'Old Testament' | 'New Testament'
type Category = {
  name: string
  testament: Testament
  summary: string
  meaning: string
  books: string[]
}

// Mock content
const categories: Category[] = [
  {
    name: 'Law',
    testament: 'Old Testament',
    summary: 'The five books of Moses, also called the Torah or Pentateuch.',
    meaning: 'They lay the foundation for everything else: creation, the fall, God’s covenant with Abraham, Israel’s rescue from Egypt, and the law given at Sinai.',
    books: ['Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy'],
  },
  {
    name: 'History',
    testament: 'Old Testament',
    summary: 'The story of Israel from entering the land to the exile and return.',
    meaning: 'They show how God keeps his promises even when his people fail: conquest, judges, kings, exile, and rebuilding.',
    books: ['Joshua', 'Judges', 'Ruth', '1–2 Samuel', '1–2 Kings', '1–2 Chronicles', 'Ezra', 'Nehemiah', 'Esther'],
  },
  {
    name: 'Wisdom and poetry',
    testament: 'Old Testament',
    summary: 'Songs, proverbs, and reflections on life.',
    meaning: 'They teach how to live well before God, how to worship, and how to face suffering, doubt, and love.',
    books: ['Job', 'Psalms', 'Proverbs', 'Ecclesiastes', 'Song of Solomon'],
  },
  {
    name: 'Major prophets',
    testament: 'Old Testament',
    summary: 'The longer prophetic books.',
    meaning: 'Prophets called Israel back to faithfulness, warned of judgment, and promised hope and restoration.',
    books: ['Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel'],
  },
  {
    name: 'Minor prophets',
    testament: 'Old Testament',
    summary: 'Twelve shorter prophetic books.',
    meaning: '“Minor” refers to length, not importance. Each addresses a specific time and people with the same call to justice and faithfulness.',
    books: ['Hosea', 'Joel', 'Amos', 'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi'],
  },
  {
    name: 'Gospels',
    testament: 'New Testament',
    summary: 'Four accounts of the life of Jesus.',
    meaning: 'They tell who Jesus is, what he taught, and how he died and rose again. Each writer emphasizes different parts of the story.',
    books: ['Matthew', 'Mark', 'Luke', 'John'],
  },
  {
    name: 'Acts',
    testament: 'New Testament',
    summary: 'The history of the early church.',
    meaning: 'It follows the spread of the message about Jesus from Jerusalem to the wider Roman world.',
    books: ['Acts'],
  },
  {
    name: 'Paul’s letters',
    testament: 'New Testament',
    summary: 'Letters written by the apostle Paul to churches and individuals.',
    meaning: 'They explain what the gospel means and how communities and individuals should live in light of it.',
    books: ['Romans', '1–2 Corinthians', 'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1–2 Thessalonians', '1–2 Timothy', 'Titus', 'Philemon'],
  },
  {
    name: 'General letters',
    testament: 'New Testament',
    summary: 'Letters by other apostles and leaders.',
    meaning: 'They encourage believers to stay faithful under pressure and to put their faith into practice.',
    books: ['Hebrews', 'James', '1–2 Peter', '1–3 John', 'Jude'],
  },
  {
    name: 'Apocalyptic',
    testament: 'New Testament',
    summary: 'A vision written in symbolic language.',
    meaning: 'It gives hope to suffering believers: evil does not have the last word, and God makes all things new.',
    books: ['Revelation'],
  },
]

const filters = ['All', 'Old Testament', 'New Testament'] as const

function BookTypes() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const shown = categories.filter((c) => filter === 'All' || c.testament === filter)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-serif text-xl font-semibold">Lumen</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link to="/plan" className="hover:underline">Reading plan</Link>
          <Link to="/read" className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">Open Bible</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20">
        <div className="py-8">
          <h1 className="font-serif text-3xl font-semibold md:text-4xl">Types of books</h1>
          <p className="mt-3 max-w-xl text-slate-600">
            The Bible is a library of 66 books in different styles. Knowing what kind of book you are reading changes how you read it.
          </p>
          <div role="tablist" aria-label="Testament" className="mt-6 inline-flex rounded-md bg-slate-200/70 p-1 text-sm">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded px-4 py-1.5 ${filter === f ? 'bg-white font-medium shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {shown.map((c) => (
            <article key={c.name} className="flex flex-col rounded-lg border border-slate-200 bg-white p-6">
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
          ))}
        </div>
      </main>
    </div>
  )
}