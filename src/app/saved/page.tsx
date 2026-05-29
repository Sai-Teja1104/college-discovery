'use client'

import Link from 'next/link'
import { BookmarkCheck, ChevronRight, Trash2 } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { colleges } from '@/data/colleges'
import CollegeCard from '@/components/colleges/CollegeCard'

export default function SavedPage() {
  const { savedColleges, toggleSave } = useAuth()
  const saved = savedColleges.map(id => colleges.find(c => c.id === id)).filter(Boolean) as (typeof colleges[0])[]

  if (saved.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-ink/5 rounded-3xl mb-6">
            <BookmarkCheck className="w-10 h-10 text-ink/30" />
          </div>
          <h1 className="font-display text-3xl font-bold text-ink mb-3">No Saved Colleges</h1>
          <p className="text-ink/50 mb-8 max-w-md mx-auto">
            Save colleges while browsing to build your personal shortlist. Click the bookmark icon on any college card.
          </p>
          <Link
            href="/colleges"
            className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold hover:bg-accent-dark transition-colors"
          >
            Browse Colleges <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-bold text-ink mb-1">Saved Colleges</h1>
          <p className="text-ink/50">Your shortlist · {saved.length} {saved.length === 1 ? 'college' : 'colleges'}</p>
        </div>
        <button
          onClick={() => saved.forEach(c => toggleSave(c.id))}
          className="flex items-center gap-2 text-ink/40 hover:text-red-500 text-sm font-medium transition-colors"
        >
          <Trash2 className="w-4 h-4" /> Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {saved.map((college, idx) => (
          <div
            key={college.id}
            className="animate-fade-up"
            style={{ animationDelay: `${idx * 60}ms`, animationFillMode: 'both' }}
          >
            <CollegeCard college={college} />
          </div>
        ))}
      </div>
    </div>
  )
}
