type Props = { book: string; number: number; total: number }

export function ChapterTitle({ book, number, total }: Props) {
  return (
    <>
      <h1 className="text-center font-serif text-4xl font-semibold">{book}</h1>
      <p className="mb-10 mt-1 text-center text-sm tracking-wide text-slate-500">
        Chapter {number} of {total}
      </p>
    </>
  )
}