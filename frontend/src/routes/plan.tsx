import { createFileRoute } from '@tanstack/react-router'
import { stages } from '../data/plan'
import { SiteHeader } from '../components/layout/SiteHeader'
import { StageCard } from '../components/plan/StageCard'
import { ProgressBar } from '../components/ui/ProgressBar'

export const Route = createFileRoute('/plan')({ component: Plan })

function Plan() {
  const done = stages.filter((s) => s.status === 'done').length
  const percent = (done / stages.length) * 100

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader current="plan" />

      <main className="mx-auto max-w-4xl px-6 pb-20">
        <div className="py-8 text-center">
          <h1 className="font-serif text-3xl font-semibold md:text-4xl">Your reading roadmap</h1>
          <p className="mt-3 text-slate-600">Read the whole Bible in about 37 weeks, one stage at a time.</p>
          <div className="mx-auto mt-6 max-w-sm">
            <div className="flex justify-between text-sm text-slate-600">
              <span>{done} of {stages.length} stages done</span>
              <span>{Math.round(percent)}%</span>
            </div>
            <ProgressBar value={percent} className="mt-2" />
          </div>
        </div>

        <ol className="relative mt-6 space-y-8">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-slate-300 md:left-1/2" aria-hidden />
          {stages.map((s, i) => (
            <StageCard key={s.title} stage={s} index={i} />
          ))}
        </ol>
      </main>
    </div>
  )
}