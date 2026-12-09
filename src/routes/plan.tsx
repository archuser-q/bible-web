import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/plan')({ component: Plan })

type Status = 'done' | 'current' | 'upcoming'
type Stage = {
  title: string
  books: string
  testament: 'Old Testament' | 'New Testament'
  duration: string
  status: Status
  progress?: number
}

// Mock data
const stages: Stage[] = [
  { title: 'Meet Jesus', books: 'Gospel of John', testament: 'New Testament', duration: '3 weeks', status: 'done' },
  { title: 'The beginning', books: 'Genesis', testament: 'Old Testament', duration: '4 weeks', status: 'done' },
  { title: 'Rescue and law', books: 'Exodus, Leviticus', testament: 'Old Testament', duration: '5 weeks', status: 'current', progress: 40 },
  { title: 'Wisdom and worship', books: 'Psalms, Proverbs', testament: 'Old Testament', duration: '6 weeks', status: 'upcoming' },
  { title: 'The prophets speak', books: 'Isaiah, Jeremiah', testament: 'Old Testament', duration: '6 weeks', status: 'upcoming' },
  { title: 'The early church', books: 'Acts, Romans', testament: 'New Testament', duration: '5 weeks', status: 'upcoming' },
  { title: 'Letters to the churches', books: 'Corinthians to Jude', testament: 'New Testament', duration: '6 weeks', status: 'upcoming' },
  { title: 'The ending', books: 'Revelation', testament: 'New Testament', duration: '2 weeks', status: 'upcoming' },
]

const dot: Record<Status, string> = {
  done: 'bg-emerald-600',
  current: 'bg-amber-600 ring-4 ring-amber-200',
  upcoming: 'bg-slate-300',
}
const label: Record<Status, string> = { done: 'Completed', current: 'In progress', upcoming: 'Up next' }

function Plan() {
  const done = stages.filter((s) => s.status === 'done').length

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-serif text-xl font-semibold">Lumen</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link to="/books" className="hover:underline">Book types</Link>
          <Link to="/read" className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">Open Bible</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-20">
        <div className="py-8 text-center">
          <h1 className="font-serif text-3xl font-semibold md:text-4xl">Your reading roadmap</h1>
          <p className="mt-3 text-slate-600">Read the whole Bible in about 37 weeks, one stage at a time.</p>
          <div className="mx-auto mt-6 max-w-sm">
            <div className="flex justify-between text-sm text-slate-600">
              <span>{done} of {stages.length} stages done</span>
              <span>{Math.round((done / stages.length) * 100)}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-200">
              <div className="h-2 rounded-full bg-emerald-600" style={{ width: `${(done / stages.length) * 100}%` }} />
            </div>
          </div>
        </div>

        <ol className="relative mt-6 space-y-8">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-slate-300 md:left-1/2" aria-hidden />
          {stages.map((s, i) => {
            const right = i % 2 === 1
            return (
              <li key={s.title} className={`relative pl-10 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-10' : 'md:pr-10'}`}>
                <span
                  className={`absolute left-[5px] top-6 size-[14px] rounded-full ${dot[s.status]} ${
                    right ? 'md:left-[-7px]' : 'md:left-auto md:right-[-7px]'
                  }`}
                  aria-hidden
                />
                <article className={`rounded-lg border bg-white p-5 ${s.status === 'current' ? 'border-amber-500 shadow-md' : 'border-slate-200'}`}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500">Stage {i + 1} · {s.duration}</span>
                    <span className={s.status === 'done' ? 'text-emerald-700' : s.status === 'current' ? 'text-amber-700' : 'text-slate-400'}>
                      {label[s.status]}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-lg font-semibold">{s.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">{s.books}</p>
                  <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{s.testament}</span>
                  {s.status === 'current' && (
                    <>
                      <div className="mt-4 h-1.5 rounded-full bg-slate-200">
                        <div className="h-1.5 rounded-full bg-amber-600" style={{ width: `${s.progress}%` }} />
                      </div>
                      <Link to="/read" className="mt-4 inline-block rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700">
                        Continue reading
                      </Link>
                    </>
                  )}
                </article>
              </li>
            )
          })}
        </ol>
      </main>
    </div>
  )
}