'use client'

import { useState, useMemo } from 'react'
import { colleges } from '@/data/colleges'
import { FilterState } from '@/types'
import CollegeCard from '@/components/colleges/CollegeCard'
import SearchFilter from '@/components/colleges/SearchFilter'
import { GraduationCap } from 'lucide-react'

const DEFAULT_FILTERS: FilterState = {
  search: '',
  type: [],
  location: [],
  feeRange: [0, 1000000],
  rating: 0,
  sortBy: 'ranking',
}

export default function CollegesPage() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [visibleCount, setVisibleCount] = useState(6)

  const filtered = useMemo(() => {
    let result = [...colleges]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.tags.some(t => t.toLowerCase().includes(q))
      )
    }

    if (filters.type.length > 0) {
      result = result.filter(c => filters.type.includes(c.type))
    }

    if (filters.location.length > 0) {
      result = result.filter(c => filters.location.includes(c.state))
    }

    if (filters.rating > 0) {
      result = result.filter(c => c.rating >= filters.rating)
    }

    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'ranking': return a.ranking.nirf - b.ranking.nirf
        case 'rating': return b.rating - a.rating
        case 'fees-low': return a.fees.min - b.fees.min
        case 'fees-high': return b.fees.max - a.fees.max
        case 'placements': return b.placements.averagePackage - a.placements.averagePackage
        default: return 0
      }
    })

    return result
  }, [filters])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-ink mb-2">Explore Colleges</h1>
        <p className="text-ink/50">Discover top engineering and management colleges across India</p>
      </div>

      {/* Search & Filter */}
      <div className="mb-8">
        <SearchFilter
          filters={filters}
          onChange={setFilters}
          totalResults={filtered.length}
        />
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((college, idx) => (
              <div
                key={college.id}
                className="animate-fade-up"
                style={{ animationDelay: `${idx * 60}ms`, animationFillMode: 'both' }}
              >
                <CollegeCard college={college} />
              </div>
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="text-center mt-12">
              <button
                onClick={() => setVisibleCount(v => v + 6)}
                className="bg-ink text-cream hover:bg-ink-soft px-8 py-3.5 rounded-xl font-semibold transition-colors"
              >
                Load More ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-24">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-ink/5 rounded-2xl mb-4">
            <GraduationCap className="w-8 h-8 text-ink/30" />
          </div>
          <h3 className="font-display text-xl font-bold text-ink mb-2">No colleges found</h3>
          <p className="text-ink/50 mb-6">Try adjusting your search or filters</p>
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="bg-accent text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-accent-dark transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  )
}
