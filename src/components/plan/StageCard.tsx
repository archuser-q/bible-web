import { Link } from '@tanstack/react-router'
import type { Stage, Status } from '../../data/plan'
import { ProgressBar } from '../ui/ProgressBar'

const dot: Record<Status, string> = {
  done: 'bg-emerald-600',
  current: 'bg-amber-600 ring-4 ring-amber-200',
  upcoming: 'bg-slate-300',
}
const label: Record<Status, string> = { done: 'Completed', current: 'In progress', upcoming: 'Up next' }
const labelColor: Record<Status, string> = { done: 'text-emerald-700', current: 'text-amber-700', upcoming: 'text-slate-400' }

export function StageCard({ stage: s, index }: { stage: Stage; index: number }) {
  const right = index % 2 === 1
  return (
    <li className={`relative pl-10 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-10' : 'md:pr-10'}`}>
      <span
        className={`absolute left-[5px] top-6 size-[14px] rounded-full ${dot[s.status]} ${right ? 'md:left-[-7px]' : 'md:left-auto md:right-[-7px]'}`}
        aria-hidden
      />
      <article className={`rounded-lg border bg-white p-5 ${s.status === 'current' ? 'border-amber-500 shadow-md' : 'border-slate-200'}`}>
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-500">Stage {index + 1} · {s.duration}</span>
          <span className={labelColor[s.status]}>{label[s.status]}</span>
        </div>
        <h2 className="mt-2 font-serif text-lg font-semibold">{s.title}</h2>
        <p className="mt-1 text-sm text-slate-600">{s.books}</p>
        <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{s.testament}</span>
        {s.status === 'current' && (
          <>
            <ProgressBar value={s.progress ?? 0} tone="amber" size="sm" className="mt-4" />
            <Link to="/read" className="mt-4 inline-block rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700">
              Continue reading
            </Link>
          </>
        )}
      </article>
    </li>
  )
}