'use client'

import Link from 'next/link'
import Image from 'next/image'
import { GitCompare, Plus, X, Star, MapPin, TrendingUp, Award, CheckCircle, ChevronRight } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { colleges } from '@/data/colleges'
import { cn, formatCurrency, formatFees, getTypeColor } from '@/lib/utils'

const COMPARE_ROWS = [
  { label: 'Location', key: 'location' as const },
  { label: 'Type', key: 'type' as const },
  { label: 'Established', key: 'established' as const },
  { label: 'NIRF Rank', key: 'nirf' as const },
  { label: 'Rating', key: 'rating' as const },
  { label: 'Fees Range', key: 'fees' as const },
  { label: 'Avg Package', key: 'avgPackage' as const },
  { label: 'Highest Package', key: 'highPackage' as const },
  { label: 'Placement Rate', key: 'placementRate' as const },
  { label: 'Accreditations', key: 'accreditation' as const },
]

export default function ComparePage() {
  const { compareList, toggleCompare, clearCompare } = useAuth()

  const selectedColleges = compareList
    .map(id => colleges.find(c => c.id === id))
    .filter(Boolean) as (typeof colleges[0])[]

  const getValue = (college: typeof colleges[0], key: string): string | number => {
    switch (key) {
      case 'location': return college.location
      case 'type': return college.type
      case 'established': return college.established
      case 'nirf': return `#${college.ranking.nirf}`
      case 'rating': return college.rating
      case 'fees': return formatFees(college.fees.min, college.fees.max)
      case 'avgPackage': return formatCurrency(college.placements.averagePackage)
      case 'highPackage': return formatCurrency(college.placements.highestPackage)
      case 'placementRate': return `${college.placements.placementRate}%`
      case 'accreditation': return college.accreditation.join(', ')
      default: return '—'
    }
  }

  // Best value highlighting
  const getBestIdx = (key: string): number => {
    if (selectedColleges.length < 2) return -1
    switch (key) {
      case 'nirf': return selectedColleges.reduce((bi, c, i, arr) => c.ranking.nirf < arr[bi].ranking.nirf ? i : bi, 0)
      case 'rating': return selectedColleges.reduce((bi, c, i, arr) => c.rating > arr[bi].rating ? i : bi, 0)
      case 'avgPackage': return selectedColleges.reduce((bi, c, i, arr) => c.placements.averagePackage > arr[bi].placements.averagePackage ? i : bi, 0)
      case 'highPackage': return selectedColleges.reduce((bi, c, i, arr) => c.placements.highestPackage > arr[bi].placements.highestPackage ? i : bi, 0)
      case 'placementRate': return selectedColleges.reduce((bi, c, i, arr) => c.placements.placementRate > arr[bi].placements.placementRate ? i : bi, 0)
      case 'fees': return selectedColleges.reduce((bi, c, i, arr) => c.fees.min < arr[bi].fees.min ? i : bi, 0)
      default: return -1
    }
  }

  if (compareList.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-ink/5 rounded-3xl mb-6">
            <GitCompare className="w-10 h-10 text-ink/30" />
          </div>
          <h1 className="font-display text-3xl font-bold text-ink mb-3">No Colleges Selected</h1>
          <p className="text-ink/50 mb-8 max-w-md mx-auto">
            Go to the colleges page and click the compare icon on any college card to add it here.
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

  const availableToAdd = colleges.filter(c => !compareList.includes(c.id)).slice(0, 6)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-bold text-ink mb-1">Compare Colleges</h1>
          <p className="text-ink/50 text-sm">Side-by-side comparison of {selectedColleges.length} colleges</p>
        </div>
        <button
          onClick={clearCompare}
          className="flex items-center gap-2 text-ink/50 hover:text-ink text-sm font-medium transition-colors"
        >
          <X className="w-4 h-4" /> Clear All
        </button>
      </div>

      {/* Compare Table */}
      <div className="bg-white rounded-2xl border border-ink/8 overflow-hidden mb-8">
        {/* College Headers */}
        <div className="grid border-b border-ink/8" style={{ gridTemplateColumns: `200px repeat(${Math.max(selectedColleges.length, 1)}, 1fr)` }}>
          <div className="p-5 bg-cream/50" />
          {selectedColleges.map(college => (
            <div key={college.id} className="p-5 border-l border-ink/8">
              <div className="relative">
                <button
                  onClick={() => toggleCompare(college.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-ink/10 hover:bg-accent hover:text-white rounded-full flex items-center justify-center transition-all"
                >
                  <X className="w-3 h-3" />
                </button>
                <div className="relative h-28 rounded-xl overflow-hidden mb-3">
                  <Image src={college.image} alt={college.name} fill className="object-cover" />
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn('text-xs font-bold px-2 py-0.5 rounded-full', getTypeColor(college.type))}>
                    {college.type}
                  </span>
                </div>
                <h3 className="font-display font-bold text-ink text-sm leading-tight">{college.shortName}</h3>
                <div className="flex items-center gap-1 text-xs text-ink/50 mt-0.5">
                  <MapPin className="w-3 h-3" /> {college.city}
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                  <span className="text-sm font-bold text-ink">{college.rating}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Add more slot */}
          {selectedColleges.length < 3 && (
            <div className="p-5 border-l border-ink/8 flex items-center justify-center">
              <div className="text-center text-ink/30">
                <div className="w-10 h-10 border-2 border-dashed border-ink/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Plus className="w-5 h-5" />
                </div>
                <p className="text-xs">Add college</p>
              </div>
            </div>
          )}
        </div>

        {/* Comparison Rows */}
        {COMPARE_ROWS.map((row, rowIdx) => {
          const bestIdx = getBestIdx(row.key)
          return (
            <div
              key={row.key}
              className={cn(
                'grid border-b border-ink/5 last:border-0',
                rowIdx % 2 === 0 ? 'bg-white' : 'bg-cream/30'
              )}
              style={{ gridTemplateColumns: `200px repeat(${Math.max(selectedColleges.length, 1)}, 1fr)` }}
            >
              <div className="p-4 flex items-center">
                <span className="text-xs font-semibold text-ink/50 uppercase tracking-wide">{row.label}</span>
              </div>
              {selectedColleges.map((college, colIdx) => (
                <div
                  key={college.id}
                  className={cn(
                    'p-4 border-l border-ink/5 flex items-center',
                    bestIdx === colIdx && 'bg-sage/5'
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-ink">{getValue(college, row.key)}</span>
                    {bestIdx === colIdx && (
                      <span className="flex items-center gap-1 text-xs text-sage font-semibold">
                        <CheckCircle className="w-3.5 h-3.5" /> Best
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {selectedColleges.length < 3 && <div className="border-l border-ink/5" />}
            </div>
          )
        })}
      </div>

      {/* Add More Colleges */}
      {selectedColleges.length < 3 && (
        <div>
          <h2 className="font-display text-xl font-bold text-ink mb-4">Add More to Compare</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {availableToAdd.map(college => (
              <button
                key={college.id}
                onClick={() => toggleCompare(college.id) }
                className="p-3 bg-white rounded-xl border border-ink/8 hover:border-accent/30 hover:shadow-md transition-all text-left group"
              >
                <div className="font-semibold text-xs text-ink group-hover:text-accent transition-colors leading-tight mb-1">
                  {college.shortName}
                </div>
                <div className="text-xs text-ink/40 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {formatCurrency(college.placements.averagePackage)}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
