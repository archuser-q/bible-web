import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { askSuggestions, chapter, testaments, type Testament } from '../data/bible'
import { useVerseSelection } from '../hooks/useVerseSelection'
import { ReaderHeader } from '../components/reader/ReaderHeader'
import { BookSidebar } from '../components/reader/BookSidebar'
import { ChapterTitle } from '../components/reader/ChapterTitle'
import { VerseList } from '../components/reader/VerseList'
import { AskPanel } from '../components/reader/AskPanel'
import type { SearchResult } from '../components/ui/SearchInput'

export const Route = createFileRoute('/read')({ component: Reader })

function Reader() {
  const [size, setSize] = useState(20)
  const [tab, setTab] = useState<Testament>('new')
  const [query, setQuery] = useState('')
  const selection = useVerseSelection(chapter)
  const books = testaments[tab]

  const results = buildSearchResults(query)

  const handleSelectResult = (result: SearchResult) => {
    if (result.kind === 'book') {
      const bookName = result.title
      const testament = (Object.keys(testaments) as Testament[]).find((t) => testaments[t].includes(bookName))
      if (testament) setTab(testament)
      setQuery('')
      return
    }

    const verseNumber = Number(result.id.replace('verse-', ''))
    if (!selection.selected.includes(verseNumber)) selection.toggleVerse(verseNumber)
    document.getElementById(`verse-${verseNumber}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setQuery('')
  }
  return (
    <div className="flex h-screen flex-col bg-slate-50 text-slate-900">
      <ReaderHeader
        query={query}
        onQueryChange={setQuery}
        results={results}
        onSelectResult={handleSelectResult}
        size={size}
        onSizeChange={setSize}
      />
      <div className="grid min-h-0 flex-1 md:grid-cols-[200px_1fr_340px]">
        <BookSidebar tab={tab} onTabChange={setTab} books={books} activeBook={chapter.book} />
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

function buildSearchResults(query: string): SearchResult[] {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return []

  const allBooks = [...testaments.old, ...testaments.new]
  const bookMatches: SearchResult[] = allBooks
    .filter((b) => b.toLowerCase().includes(keyword))
    .map((b) => ({ id: `book-${b}`, kind: 'book', title: b }))

  const verseMatches: SearchResult[] = chapter.verses
    .filter((v) => v.text.toLowerCase().includes(keyword))
    .map((v) => ({
      id: `verse-${v.n}`,
      kind: 'verse',
      title: `${chapter.book} ${chapter.number}:${v.n}`,
      subtitle: v.text,
    }))

  return [...bookMatches, ...verseMatches].slice(0, 8)
}