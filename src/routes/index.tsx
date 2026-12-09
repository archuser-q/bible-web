import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Landing })

const features = [
  { title: 'Read by book and chapter', text: 'Pick a book, pick a chapter, and read without distractions. Adjust the text size to suit you.' },
  { title: 'Ask about any verse', text: 'Select a verse, ask your question, and get an explanation with context and related passages.' },
  { title: 'Save verses and notes', text: 'Bookmark the verses that matter and keep private notes on each one.' },
]

function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="font-serif text-xl font-semibold">Lumen</span>
        <nav className="flex items-center gap-6 text-sm">
          <a href="#features" className="hover:underline">Features</a>
          <Link to="/books" className="hover:underline">Book types</Link>
          <Link to="/plan" className="hover:underline">Reading plan</Link>
          <Link to="/read" className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700">
            Open Bible
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-20 pt-12 md:grid-cols-2">
        <div>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Read a verse. Understand it in context.
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-slate-600">
            Read chapter by chapter and ask about any verse: its meaning, historical background, original words, and related passages.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/read" className="rounded-md bg-amber-600 px-5 py-3 text-sm font-medium text-white hover:bg-amber-700">
              Start reading
            </Link>
            <a href="#features" className="rounded-md border border-slate-300 px-5 py-3 text-sm hover:bg-white">
              See features
            </a>
          </div>
        </div>

        <div className="rounded-lg bg-slate-900 p-6 text-white shadow-xl">
          <p className="text-sm text-white/60">John 3:16</p>
          <p className="mt-3 font-serif text-lg leading-8">
            For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.
          </p>
          <div className="mt-5 rounded-md bg-white/10 p-4 text-sm leading-relaxed">
            <p className="text-white/60">You ask</p>
            <p>What does “everlasting life” mean here?</p>
            <p className="mt-3 text-white/60">Answer</p>
            <p>In John&apos;s Gospel, it is the life of God himself, beginning the moment someone believes, not only life that never ends…</p>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <h2 className="font-serif text-lg font-semibold">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-6 py-8 text-sm text-slate-500">
        Answers are for reference only. Always check them against the text itself.
      </footer>
    </div>
  )
}