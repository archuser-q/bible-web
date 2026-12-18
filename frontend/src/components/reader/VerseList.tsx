import type { Chapter } from '../../data/bible'
import type { VerseSelection } from '../../hooks/useVerseSelection'
import { colors } from '../../lib/highlight'
import { VerseToolbar } from './VerseToolbar'

type Props = { chapter: Chapter; size: number; selection: VerseSelection }

export function VerseList({ chapter, size, selection }: Props) {
  const { selected, highlights, lastPicked, toggleVerse } = selection
  return (
    <div className="font-serif" style={{ fontSize: size, lineHeight: 1.9 }}>
      {chapter.verses.map((v) => {
        const hl = highlights[v.n]
        const isSelected = selected.includes(v.n)
        return (
          <div key={v.n} id={`verse-${v.n}`} className="mb-2">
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
            {v.n === lastPicked && <VerseToolbar {...selection} />}
          </div>
        )
      })}
    </div>
  )
}