'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Star, BookmarkPlus, BookmarkCheck, GitCompare, TrendingUp, IndianRupee } from 'lucide-react'
import { College } from '@/types'
import { useAuth } from '@/lib/auth-context'
import { cn, formatFees, formatCurrency, getTypeColor } from '@/lib/utils'

interface CollegeCardProps {
  college: College
  className?: string
}

export default function CollegeCard({ college, className }: CollegeCardProps) {
  const { toggleSave, isSaved, toggleCompare, isInCompare } = useAuth()
  const saved = isSaved(college.id)
  const inCompare = isInCompare(college.id)

  return (
    <div className={cn(
      'group bg-white rounded-2xl overflow-hidden border border-ink/8 hover:border-accent/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
      className
    )}>
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={college.image}
          alt={college.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />

        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <span className={cn('px-2.5 py-1 rounded-full text-xs font-bold', getTypeColor(college.type))}>
            {college.type}
          </span>
        </div>

        {/* NIRF Rank */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
          <span className="text-xs font-bold text-ink">NIRF #{college.ranking.nirf}</span>
        </div>

        {/* Action buttons */}
        <div className="absolute bottom-3 right-3 flex gap-2">
          <button
            onClick={(e) => { e.preventDefault(); toggleCompare(college.id) }}
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center transition-all',
              inCompare ? 'bg-sage text-white' : 'bg-white/80 text-ink hover:bg-white'
            )}
            title={inCompare ? 'Remove from compare' : 'Add to compare'}
          >
            <GitCompare className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); toggleSave(college.id) }}
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center transition-all',
              saved ? 'bg-accent text-white' : 'bg-white/80 text-ink hover:bg-white'
            )}
            title={saved ? 'Remove from saved' : 'Save college'}
          >
            {saved ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
          </button>
        </div>

        {/* College Name on image */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-white text-sm font-semibold">{college.rating}</span>
            <span className="text-white/70 text-xs">({college.totalRatings.toLocaleString()})</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <Link href={`/colleges/${college.id}`} className="block p-4">
        <h3 className="font-display text-base font-bold text-ink leading-tight mb-1 group-hover:text-accent transition-colors">
          {college.shortName}
        </h3>
        <p className="text-ink/50 text-xs mb-3 line-clamp-1">{college.name}</p>

        <div className="flex items-center gap-1.5 text-ink/60 text-xs mb-4">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>{college.location}</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-cream rounded-xl p-2.5">
            <div className="flex items-center gap-1 mb-1">
              <IndianRupee className="w-3 h-3 text-ink/40" />
              <span className="text-[10px] text-ink/40 font-medium uppercase tracking-wide">Fees/yr</span>
            </div>
            <p className="text-sm font-bold text-ink">
              {formatFees(college.fees.min, college.fees.max).split('–')[0].trim()}
            </p>
          </div>
          <div className="bg-cream rounded-xl p-2.5">
            <div className="flex items-center gap-1 mb-1">
              <TrendingUp className="w-3 h-3 text-ink/40" />
              <span className="text-[10px] text-ink/40 font-medium uppercase tracking-wide">Avg. Package</span>
            </div>
            <p className="text-sm font-bold text-ink">
              {formatCurrency(college.placements.averagePackage)}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {college.tags.slice(0, 2).map(tag => (
            <span key={tag} className="px-2 py-0.5 bg-accent/8 text-accent text-[10px] font-semibold rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </div>
  )
}
