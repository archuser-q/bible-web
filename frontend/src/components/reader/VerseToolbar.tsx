import { colorKeys, colors } from '../../lib/highlight'
import type { VerseSelection } from '../../hooks/useVerseSelection'

type Props = Pick<VerseSelection, 'selected' | 'highlights' | 'copied' | 'copySelection' | 'applyColor' | 'clearColors'>

export function VerseToolbar({ selected, highlights, copied, copySelection, applyColor, clearColors }: Props) {
  return (
    <div
      role="toolbar"
      aria-label="Verse actions"
      className="mt-1 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 font-sans text-sm shadow-md"
    >
      <button onClick={copySelection} className="rounded px-3 py-1.5 hover:bg-slate-100">
        {copied ? 'Copied!' : 'Copy'}
      </button>
      <span className="mx-1 h-5 w-px bg-slate-200" aria-hidden />
      {colorKeys.map((c) => {
        const active = selected.every((n) => highlights[n] === c)
        return (
          <button
            key={c}
            onClick={() => applyColor(c)}
            aria-label={`Highlight ${colors[c].label}`}
            aria-pressed={active}
            className={`grid size-7 place-items-center rounded-full hover:bg-slate-100 ${active ? 'bg-slate-100' : ''}`}
          >
            <span className={`size-4 rounded-full ${colors[c].dot}`} />
          </button>
        )
      })}
      {selected.some((n) => highlights[n]) && (
        <button onClick={clearColors} aria-label="Remove highlight" className="ml-1 rounded px-2 py-1.5 text-xs text-slate-500 hover:bg-slate-100">
          Clear
        </button>
      )}
    </div>
  )
}