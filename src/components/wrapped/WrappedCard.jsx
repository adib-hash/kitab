import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { hasWrapped } from '../../lib/wrapped'

const SPINES = [['#F59E0B', 30], ['#DCC9AC', 24], ['#1C1917', 38], ['#99D9CF', 34], ['#A63A2B', 27]]

/** The way into a year's Wrapped. Renders nothing when that year has none. */
export function WrappedCard({ books, year }) {
  if (!year || !hasWrapped(books, year)) return null
  return (
    <Link to={`/wrapped/${year}`} className="flex items-center gap-4 rounded-xl bg-teal-700 text-white pl-4 pr-3 py-4 active:scale-[0.99] transition-transform">
      <span aria-hidden="true" className="flex items-end gap-0.5 flex-shrink-0">
        {SPINES.map(([bg, h]) => <i key={bg} className="w-2 rounded-t-sm" style={{ background: bg, height: h }} />)}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-serif text-lg font-semibold leading-tight">Your {year} in books</span>
        <span className="block text-xs mt-0.5">Kitab Wrapped is ready</span>
      </span>
      <ChevronRight size={18} className="flex-shrink-0" aria-hidden="true" />
    </Link>
  )
}
