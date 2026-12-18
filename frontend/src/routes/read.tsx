import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { askSuggestions, chapter, testaments, type Testament } from '../data/bible'
import { useVerseSelection } from '../hooks/useVerseSelection'
import { ReaderHeader } from '../components/reader/ReaderHeader'
import { BookSidebar } from '../components/reader/BookSidebar'
import { ChapterTitle } from '../components/reader/ChapterTitle'
import { VerseList } from '../components/reader/VerseList'
import { AskPanel } from '../components/reader/AskPanel'

export const Route = createFileRoute('/read')({ component: Reader })

function Reader() {
  const [size, setSize] = useState(20)
  const [tab, setTab] = useState<Testament>('new')
  const [query, setQuery] = useState('')
  const selection = useVerseSelection(chapter)
  const books = testaments[tab].filter((b) => b.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className="flex h-screen flex-col bg-slate-50 text-slate-900">
      <ReaderHeader query={query} onQueryChange={setQuery} size={size} onSizeChange={setSize} />
      <div className="grid min-h-0 flex-1 md:grid-cols-[200px_1fr_340px]">
        <BookSidebar tab={tab} onTabChange={setTab} books={books} query={query} activeBook={chapter.book} />
        <main className="overflow-y-auto px-6 py-10">
          <article className="mx-auto max-w-[62ch]">
            <ChapterTitle book={chapter.book} number={chapter.number} total={chapter.totalChapters} />
            <VerseList chapter={chapter} size={size} selection={selection} />
          </article>
        </main>
        <AskPanel
          selection={selection.selected.length ? { reference: selection.reference, text: selection.text } : null}
          suggestions={askSuggestions}
        />
      </div>
    </div>
  )
}