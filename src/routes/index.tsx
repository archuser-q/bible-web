import { createFileRoute, Link } from '@tanstack/react-router'
import { SiteHeader } from '../components/layout/SiteHeader'
import { FeatureCard } from '../components/landing/FeatureCard'
import { VersePreview } from '../components/landing/VersePreview'

export const Route = createFileRoute('/')({ component: Landing })

const features = [
  { title: 'Read by book and chapter', text: 'Pick a book, pick a chapter, and read without distractions. Adjust the text size to suit you.' },
  { title: 'Ask about any verse', text: 'Select a verse, ask your question, and get an explanation with context and related passages.' },
  { title: 'Save verses and notes', text: 'Bookmark the verses that matter and keep private notes on each one.' },
]

function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader>
        <a href="#features" className="hover:underline">Features</a>
      </SiteHeader>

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

        <VersePreview
          reference="John 3:16"
          text="For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
          question="What does “everlasting life” mean here?"
          answer="In John’s Gospel, it is the life of God himself, beginning the moment someone believes, not only life that never ends…"
        />
      </section>

      <section id="features" className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-6 py-8 text-sm text-slate-500">
        Answers are for reference only. Always check them against the text itself.
      </footer>
    </div>
  )
}