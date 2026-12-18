import { Link } from '@tanstack/react-router'

export function Brand({ className = 'text-xl' }: { className?: string }) {
  return (
    <Link to="/" className={`font-serif font-semibold ${className}`}>
      Lumen
    </Link>
  )
}