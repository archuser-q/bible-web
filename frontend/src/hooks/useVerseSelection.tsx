import { useState } from 'react'
import type { Chapter } from '../data/bible'
import type { Color } from '../lib/highlight'
import { formatRef } from '../lib/reference'

export function useVerseSelection(chapter: Chapter) {
  const [selected, setSelected] = useState<number[]>([])
  const [highlights, setHighlights] = useState<Record<number, Color>>({})
  const [copied, setCopied] = useState(false)

  const picked = chapter.verses.filter((v) => selected.includes(v.n))
  const lastPicked = selected.length ? Math.max(...selected) : null
  const reference = formatRef(chapter.book, chapter.number, selected)
  const text = picked.map((v) => v.text).join(' ')

  const toggleVerse = (n: number) =>
    setSelected((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n].sort((a, b) => a - b)))

  const copySelection = async () => {
    try {
      await navigator.clipboard.writeText(`“${text}” — ${reference}`)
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

  return { selected, highlights, copied, lastPicked, reference, text, toggleVerse, copySelection, applyColor, clearColors }
}

export type VerseSelection = ReturnType<typeof useVerseSelection>