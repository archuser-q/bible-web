import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { askSuggestions, type Chapter, type Testament } from '../data/bible'
import { useBooks, useChapter, type ApiBook } from '../hooks/useBible'
import { useVerseSelection } from '../hooks/useVerseSelection'
import { ReaderHeader } from '../components/reader/ReaderHeader'
import { BookSidebar } from '../components/reader/BookSidebar'
import { ChapterTitle } from '../components/reader/ChapterTitle'
import { VerseList } from '../components/reader/VerseList'
import { AskPanel } from '../components/reader/AskPanel'
import type { SearchResult } from '../components/ui/SearchInput'

export const Route = createFileRoute('/read')({ component: Reader })

const testamentCodes: Record<Testament, ApiBook['testament']> = { old: 'OT', new: 'NT' }

const emptyChapter: Chapter = { book: '', number: 1, totalChapters: 0, verses: [] }

function Reader() {
  const [size, setSize] = useState(20)
  const [tab, setTab] = useState<Testament>('new')
  const [query, setQuery] = useState('')
  const [bookId, setBookId] = useState(43)
  const [chapterNo, setChapterNo] = useState(3)

  const booksQuery = useBooks()
  const chapterQuery = useChapter(bookId, chapterNo)

  const allBooks = booksQuery.data ?? []
  const chapter = chapterQuery.data ?? emptyChapter
  const selection = useVerseSelection(chapter)

  const tabBooks = allBooks.filter((b) => b.testament === testamentCodes[tab])
  const results = buildSearchResults(query, allBooks, chapter)

  const handleSelectBook = (id: number) => {
    setBookId(id)
    setChapterNo(1)
  }

  const handleSelectResult = (result: SearchResult) => {
    if (result.kind === 'book') {
      const pickedId = Number(result.id.replace('book-', ''))
      const pickedBook = allBooks.find((b) => b.id === pickedId)

      if (pickedBook) {
        const pickedTab: Testament = pickedBook.testament === 'OT' ? 'old' : 'new'
        setTab(pickedTab)
        handleSelectBook(pickedBook.id)
      }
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
        <BookSidebar
          tab={tab}
          onTabChange={setTab}
          books={tabBooks}
          activeBookId={bookId}
          onSelectBook={handleSelectBook}
        />
        <main className="overflow-y-auto px-6 py-10">
          <article className="mx-auto max-w-[62ch]">
            {chapterQuery.isPending && <p className="text-center text-slate-500">Loading…</p>}
            {chapterQuery.isError && <p className="text-center text-red-600">Could not load this chapter.</p>}
            {chapterQuery.data && (
              <>
                <ChapterTitle book={chapter.book} number={chapter.number} total={chapter.totalChapters} />
                <VerseList chapter={chapter} size={size} selection={selection} />
              </>
            )}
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

function buildSearchResults(query: string, books: ApiBook[], chapter: Chapter): SearchResult[] {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return []

  const bookMatches: SearchResult[] = books
    .filter((b) => b.name.toLowerCase().includes(keyword))
    .map((b) => ({ id: `book-${b.id}`, kind: 'book', title: b.name }))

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