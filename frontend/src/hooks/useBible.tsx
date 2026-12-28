import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { Chapter } from '../data/bible'
import { apiGet } from '../lib/api'

export type ApiBook = { id: number; name: string; testament: 'OT' | 'NT' }

type ApiBookDetail = ApiBook & { chapterCount: number }

type ApiChapter = {
  bookId: number
  bookName: string
  chapter: number
  verses: { verse: number; text: string }[]
}

export function useBooks() {
  return useQuery({
    queryKey: ['books'],
    queryFn: () => apiGet<ApiBook[]>('/books'),
    staleTime: Infinity,
  })
}

export function useChapter(bookId: number, chapterNo: number) {
  return useQuery({
    queryKey: ['chapter', bookId, chapterNo],
    placeholderData: keepPreviousData,
    queryFn: async (): Promise<Chapter> => {
      const chapterRequest = apiGet<ApiChapter>(`/books/${bookId}/chapters/${chapterNo}`)
      const bookRequest = apiGet<ApiBookDetail>(`/books/${bookId}`)

      const [chapterData, bookData] = await Promise.all([chapterRequest, bookRequest])

      const verses = chapterData.verses.map((v) => ({ n: v.verse, text: v.text }))

      return {
        book: chapterData.bookName,
        number: chapterData.chapter,
        totalChapters: bookData.chapterCount,
        verses,
      }
    },
  })
}