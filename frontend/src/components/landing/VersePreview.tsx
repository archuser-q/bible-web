type Props = { reference: string; text: string; question: string; answer: string }

export function VersePreview({ reference, text, question, answer }: Props) {
  return (
    <div className="rounded-lg bg-slate-900 p-6 text-white shadow-xl">
      <p className="text-sm text-white/60">{reference}</p>
      <p className="mt-3 font-serif text-lg leading-8">{text}</p>
      <div className="mt-5 rounded-md bg-white/10 p-4 text-sm leading-relaxed">
        <p className="text-white/60">You ask</p>
        <p>{question}</p>
        <p className="mt-3 text-white/60">Answer</p>
        <p>{answer}</p>
      </div>
    </div>
  )
}