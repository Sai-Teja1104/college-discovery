'use client'

import Link from 'next/link'
import { GitCompare, X } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { colleges } from '@/data/colleges'
import { usePathname } from 'next/navigation'

export default function CompareBar() {
  const { compareList, toggleCompare, clearCompare } = useAuth()
  const pathname = usePathname()

  if (compareList.length === 0 || pathname === '/compare') return null

  const selectedColleges = compareList.map(id => colleges.find(c => c.id === id)).filter(Boolean)

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-up">
      <div className="bg-ink text-cream rounded-2xl shadow-2xl px-5 py-3 flex items-center gap-4">
        <GitCompare className="w-5 h-5 text-accent shrink-0" />
        <div className="flex items-center gap-3">
          {selectedColleges.map(college => college && (
            <div key={college.id} className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1">
              <span className="text-xs font-semibold">{college.shortName}</span>
              <button
                onClick={() => toggleCompare(college.id)}
                className="text-white/50 hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {compareList.length < 3 && (
            <span className="text-white/40 text-xs">
              + {3 - compareList.length} more
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 border-l border-white/20 pl-4">
          <button onClick={clearCompare} className="text-white/50 hover:text-white text-xs">
            Clear
          </button>
          {compareList.length >= 2 && (
            <Link
              href="/compare"
              className="bg-accent hover:bg-accent-dark text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors"
            >
              Compare Now
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
