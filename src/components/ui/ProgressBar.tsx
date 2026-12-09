const tones = { emerald: 'bg-emerald-600', amber: 'bg-amber-600' }
const sizes = { sm: 'h-1.5', md: 'h-2' }

type Props = { value: number; tone?: keyof typeof tones; size?: keyof typeof sizes; className?: string }

export function ProgressBar({ value, tone = 'emerald', size = 'md', className = '' }: Props) {
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`${sizes[size]} rounded-full bg-slate-200 ${className}`}
    >
      <div className={`${sizes[size]} rounded-full ${tones[tone]}`} style={{ width: `${value}%` }} />
    </div>
  )
}