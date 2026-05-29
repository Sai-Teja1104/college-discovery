'use client'

import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { FilterState } from '@/types'
import { collegeTypes, states } from '@/data/colleges'
import { cn } from '@/lib/utils'

interface SearchFilterProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  totalResults: number
}

export default function SearchFilter({ filters, onChange, totalResults }: SearchFilterProps) {
  const [showFilters, setShowFilters] = useState(false)

  const update = (key: keyof FilterState, value: unknown) => {
    onChange({ ...filters, [key]: value })
  }

  const toggleArrayFilter = (key: 'type' | 'location', value: string) => {
    const arr = filters[key]
    update(key, arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value])
  }

  const hasActiveFilters =
    filters.type.length > 0 ||
    filters.location.length > 0 ||
    filters.rating > 0

  const resetFilters = () => {
    onChange({
      ...filters,
      type: [],
      location: [],
      feeRange: [0, 1000000],
      rating: 0,
    })
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
          <input
            type="text"
            value={filters.search}
            onChange={e => update('search', e.target.value)}
            placeholder="Search colleges, cities, courses..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-ink/12 rounded-xl text-sm focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/10 transition-all"
          />
          {filters.search && (
            <button
              onClick={() => update('search', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            'flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all',
            showFilters || hasActiveFilters
              ? 'bg-accent text-white border-accent'
              : 'bg-white border-ink/12 text-ink hover:border-accent/30'
          )}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {hasActiveFilters && (
            <span className="bg-white/30 text-white text-xs rounded-full px-1.5 py-0.5">
              {filters.type.length + filters.location.length + (filters.rating > 0 ? 1 : 0)}
            </span>
          )}
        </button>

        {/* Sort */}
        <div className="relative">
          <select
            value={filters.sortBy}
            onChange={e => update('sortBy', e.target.value)}
            className="appearance-none bg-white border border-ink/12 rounded-xl px-4 py-3 pr-8 text-sm font-medium text-ink focus:outline-none focus:border-accent/50 cursor-pointer"
          >
            <option value="ranking">By Ranking</option>
            <option value="rating">By Rating</option>
            <option value="fees-low">Fees: Low to High</option>
            <option value="fees-high">Fees: High to Low</option>
            <option value="placements">By Placements</option>
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40 pointer-events-none" />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-ink/60">
          Showing <span className="font-semibold text-ink">{totalResults}</span> colleges
        </span>
        {hasActiveFilters && (
          <button onClick={resetFilters} className="text-accent hover:text-accent-dark font-medium flex items-center gap-1">
            <X className="w-3.5 h-3.5" />
            Clear filters
          </button>
        )}
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white border border-ink/10 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-up">
          {/* College Type */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-ink/40 mb-3">College Type</h4>
            <div className="flex flex-wrap gap-2">
              {collegeTypes.map(type => (
                <button
                  key={type}
                  onClick={() => toggleArrayFilter('type', type)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all',
                    filters.type.includes(type)
                      ? 'bg-ink text-cream border-ink'
                      : 'bg-transparent text-ink/60 border-ink/15 hover:border-ink/30'
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* State */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-ink/40 mb-3">State</h4>
            <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto">
              {states.map(state => (
                <button
                  key={state}
                  onClick={() => toggleArrayFilter('location', state)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all',
                    filters.location.includes(state)
                      ? 'bg-ink text-cream border-ink'
                      : 'bg-transparent text-ink/60 border-ink/15 hover:border-ink/30'
                  )}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-ink/40 mb-3">Minimum Rating</h4>
            <div className="flex gap-2">
              {[0, 3.5, 4.0, 4.5].map(r => (
                <button
                  key={r}
                  onClick={() => update('rating', r)}
                  className={cn(
                    'flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all',
                    filters.rating === r
                      ? 'bg-ink text-cream border-ink'
                      : 'bg-transparent text-ink/60 border-ink/15 hover:border-ink/30'
                  )}
                >
                  {r === 0 ? 'Any' : `${r}+`}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
