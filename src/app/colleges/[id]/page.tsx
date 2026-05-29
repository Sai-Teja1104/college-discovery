'use client'

import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
  MapPin, Star, BookmarkPlus, BookmarkCheck, GitCompare, TrendingUp,
  Award, Users, GraduationCap, Building, Globe, ChevronLeft,
  CheckCircle, Clock, Layers, ExternalLink
} from 'lucide-react'
import { colleges, reviews } from '@/data/colleges'
import { useAuth } from '@/lib/auth-context'
import { cn, formatCurrency, formatFees, getTypeColor } from '@/lib/utils'

export default function CollegeDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const college = colleges.find(c => c.id === id)
  if (!college) notFound()

  const { toggleSave, isSaved, toggleCompare, isInCompare } = useAuth()
  const saved = isSaved(college.id)
  const inCompare = isInCompare(college.id)
  const collegeReviews = reviews.filter(r => r.collegeId === college.id)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-72 lg:h-96">
        <Image src={college.image} alt={college.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />

        {/* Back */}
        <Link
          href="/colleges"
          className="absolute top-6 left-4 sm:left-8 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-ink px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </Link>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className={cn('px-3 py-1 rounded-full text-xs font-bold', getTypeColor(college.type))}>
                    {college.type}
                  </span>
                  <span className="bg-white/90 text-ink text-xs font-bold px-2.5 py-1 rounded-lg">
                    NIRF #{college.ranking.nirf}
                  </span>
                  {college.ranking.qs && (
                    <span className="bg-gold/20 text-gold-light text-xs font-bold px-2.5 py-1 rounded-lg">
                      QS #{college.ranking.qs}
                    </span>
                  )}
                </div>
                <h1 className="font-display text-3xl lg:text-4xl font-bold text-white mb-1">{college.name}</h1>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <MapPin className="w-4 h-4" />
                  {college.location} · Est. {college.established}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => toggleCompare(college.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
                    inCompare
                      ? 'bg-sage text-white'
                      : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30'
                  )}
                >
                  <GitCompare className="w-4 h-4" />
                  {inCompare ? 'In Compare' : 'Compare'}
                </button>
                <button
                  onClick={() => toggleSave(college.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
                    saved
                      ? 'bg-accent text-white'
                      : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30'
                  )}
                >
                  {saved ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                  {saved ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Overview */}
            <section className="bg-white rounded-2xl p-6 border border-ink/8">
              <h2 className="font-display text-xl font-bold text-ink mb-4">Overview</h2>
              <p className="text-ink/70 leading-relaxed mb-5">{college.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-3 p-4 bg-cream rounded-xl">
                <div className="text-4xl font-display font-bold text-ink">{college.rating}</div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[1,2,3,4,5].map(s => (
                      <Star
                        key={s}
                        className={cn('w-4 h-4', s <= Math.round(college.rating) ? 'text-gold fill-gold' : 'text-ink/20')}
                      />
                    ))}
                  </div>
                  <p className="text-ink/50 text-xs">{college.totalRatings.toLocaleString()} student ratings</p>
                </div>
              </div>
            </section>

            {/* Courses */}
            <section className="bg-white rounded-2xl p-6 border border-ink/8">
              <h2 className="font-display text-xl font-bold text-ink mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-accent" /> Courses Offered
              </h2>
              <div className="space-y-3">
                {college.courses.map(course => (
                  <div key={course.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-cream rounded-xl gap-3">
                    <div>
                      <h3 className="font-semibold text-ink text-sm">{course.name}</h3>
                      <div className="flex items-center gap-3 text-xs text-ink/50 mt-1">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.seats} seats</span>
                        <span className="flex items-center gap-1"><Layers className="w-3 h-3" /> {course.eligibility}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-bold text-ink">{formatCurrency(course.fees)}</div>
                      <div className="text-xs text-ink/40">per year</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Placements */}
            <section className="bg-white rounded-2xl p-6 border border-ink/8">
              <h2 className="font-display text-xl font-bold text-ink mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-sage" /> Placement Statistics
              </h2>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Avg Package', value: formatCurrency(college.placements.averagePackage), color: 'text-sage' },
                  { label: 'Highest Package', value: formatCurrency(college.placements.highestPackage), color: 'text-accent' },
                  { label: 'Placement Rate', value: `${college.placements.placementRate}%`, color: 'text-gold' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="text-center p-4 bg-cream rounded-xl">
                    <div className={cn('font-display text-2xl font-bold mb-1', color)}>{value}</div>
                    <div className="text-xs text-ink/50">{label}</div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-ink/60 mb-3">Top Recruiters</h3>
                <div className="flex flex-wrap gap-2">
                  {college.placements.topRecruiters.map(r => (
                    <span key={r} className="px-3 py-1.5 bg-ink/5 rounded-lg text-xs font-semibold text-ink">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Reviews */}
            {collegeReviews.length > 0 && (
              <section className="bg-white rounded-2xl p-6 border border-ink/8">
                <h2 className="font-display text-xl font-bold text-ink mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-gold fill-gold" /> Student Reviews
                </h2>
                <div className="space-y-5">
                  {collegeReviews.map(review => (
                    <div key={review.id} className="border-b border-ink/8 last:border-0 pb-5 last:pb-0">
                      <div className="flex items-start gap-3 mb-3">
                        <img src={review.avatar} alt={review.userName} className="w-10 h-10 rounded-full" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-sm text-ink">{review.userName}</h4>
                            <div className="flex items-center gap-0.5">
                              {[1,2,3,4,5].map(s => (
                                <Star key={s} className={cn('w-3 h-3', s <= review.rating ? 'text-gold fill-gold' : 'text-ink/15')} />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-ink/40">{review.course} · {review.batch}</p>
                        </div>
                      </div>
                      <h5 className="font-semibold text-ink text-sm mb-1.5">{review.title}</h5>
                      <p className="text-ink/70 text-sm leading-relaxed mb-3">{review.content}</p>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs font-semibold text-sage mb-1.5">Pros</p>
                          {review.pros.map(p => (
                            <div key={p} className="flex items-start gap-1.5 text-xs text-ink/60 mb-1">
                              <CheckCircle className="w-3 h-3 text-sage shrink-0 mt-0.5" /> {p}
                            </div>
                          ))}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-accent mb-1.5">Cons</p>
                          {review.cons.map(c => (
                            <div key={c} className="flex items-start gap-1.5 text-xs text-ink/60 mb-1">
                              <div className="w-3 h-3 rounded-full border border-accent/50 shrink-0 mt-0.5" />
                              {c}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Quick Info */}
            <div className="bg-white rounded-2xl p-5 border border-ink/8">
              <h3 className="font-display font-bold text-ink mb-4">Quick Info</h3>
              <div className="space-y-3">
                {[
                  { label: 'Fees Range', value: formatFees(college.fees.min, college.fees.max), icon: '₹' },
                  { label: 'Established', value: college.established.toString(), icon: '📅' },
                  { label: 'Type', value: college.type, icon: '🏛️' },
                  { label: 'Location', value: college.city, icon: '📍' },
                ].map(({ label, value, icon }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 border-b border-ink/5 last:border-0">
                    <div className="flex items-center gap-2 text-ink/50 text-sm">
                      <span>{icon}</span> {label}
                    </div>
                    <span className="font-semibold text-sm text-ink">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Accreditation */}
            <div className="bg-white rounded-2xl p-5 border border-ink/8">
              <h3 className="font-display font-bold text-ink mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-gold" /> Accreditations
              </h3>
              <div className="flex flex-wrap gap-2">
                {college.accreditation.map(a => (
                  <span key={a} className="px-3 py-1.5 bg-gold/10 text-gold text-xs font-bold rounded-lg">{a}</span>
                ))}
              </div>
            </div>

            {/* Facilities */}
            <div className="bg-white rounded-2xl p-5 border border-ink/8">
              <h3 className="font-display font-bold text-ink mb-3 flex items-center gap-2">
                <Building className="w-4 h-4 text-sage" /> Facilities
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {college.facilities.map(f => (
                  <div key={f} className="flex items-center gap-1.5 text-xs text-ink/60">
                    <CheckCircle className="w-3.5 h-3.5 text-sage shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Website */}
            <a
              href={college.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-ink text-cream py-3.5 rounded-xl font-semibold hover:bg-ink-soft transition-colors text-sm"
            >
              <Globe className="w-4 h-4" />
              Visit Official Website
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
