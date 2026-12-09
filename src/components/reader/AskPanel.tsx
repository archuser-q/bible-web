type Props = {
  selection: { reference: string; text: string } | null
  suggestions: string[]
}

export function AskPanel({ selection, suggestions }: Props) {
  return (
    <aside className="hidden flex-col border-l border-slate-200 bg-white md:flex">
      {selection === null ? (
        <div className="grid flex-1 place-items-center p-8 text-center text-sm text-slate-500">
          <p>Select one or more verses to ask a question about them.</p>
        </div>
      ) : (
        <>
          <div className="border-b border-slate-200 p-4">
            <p className="text-sm text-slate-500">Asking about</p>
            <p className="font-serif font-semibold">{selection.reference}</p>
            <p className="mt-1 line-clamp-2 font-serif text-sm text-slate-500">{selection.text}</p>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
            <div className="ml-8 rounded-lg bg-slate-900 p-3 text-white">What does “everlasting life” mean here?</div>
            <div className="mr-8 rounded-lg bg-slate-100 p-3">
              In John&apos;s Gospel, “everlasting life” is the life of God himself, beginning when a person believes rather than only lasting forever. See also John 17:3.
            </div>
          </div>
          <div className="border-t border-slate-200 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button key={s} className="rounded-full border border-slate-300 px-3 py-1 text-xs hover:bg-slate-100">
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input aria-label="Your question" placeholder="Ask about this verse" className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm" />
              <button className="rounded-md bg-amber-600 px-4 text-sm font-medium text-white hover:bg-amber-700">Send</button>
            </div>
          </div>
        </>
      )}
    </aside>
  )
}