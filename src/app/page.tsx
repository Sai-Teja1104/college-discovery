import Link from 'next/link'
import { Search, GraduationCap, Star, MapPin, TrendingUp, BookOpen, GitCompare, ChevronRight, Award, Users, Building2 } from 'lucide-react'
import { colleges } from '@/data/colleges'
import { formatCurrency } from '@/lib/utils'

export default function Home() {
  const topColleges = colleges.sort((a, b) => a.ranking.nirf - b.ranking.nirf).slice(0, 3)

  const stats = [
    { label: 'Colleges Listed', value: '1,200+', icon: Building2 },
    { label: 'Student Reviews', value: '50,000+', icon: Users },
    { label: 'Courses Available', value: '8,500+', icon: BookOpen },
    { label: 'States Covered', value: '28+', icon: MapPin },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-ink text-cream">
        {/* Background texture */}
        <div className="absolute inset-0 bg-noise opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink-soft to-ink/90" />

        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent/15 border border-accent/25 text-accent-light px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Star className="w-3.5 h-3.5 fill-current" />
              India&apos;s Most Trusted College Platform
            </div>

            <h1 className="font-display text-5xl lg:text-7xl font-bold leading-tight mb-6 text-balance">
              Find Your{' '}
              <span className="text-accent italic">Perfect</span>
              <br />
              College Match
            </h1>

            <p className="text-cream/60 text-xl leading-relaxed mb-10 max-w-xl">
              Explore 1,200+ colleges with real placement data, verified reviews, and powerful comparison tools. Make your most important decision with confidence.
            </p>

            {/* Search Bar */}
            <div className="flex gap-3 max-w-xl">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40" />
                <Link href="/colleges" className="block">
                  <input
                    readOnly
                    placeholder="Search colleges, cities, courses..."
                    className="w-full pl-12 pr-4 py-4 bg-white/95 text-ink rounded-xl text-sm cursor-pointer hover:bg-white transition-colors focus:outline-none"
                  />
                </Link>
              </div>
              <Link
                href="/colleges"
                className="bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-4 rounded-xl transition-colors whitespace-nowrap flex items-center gap-2"
              >
                Explore
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Popular Searches */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="text-cream/40 text-sm">Popular:</span>
              {['IIT Bombay', 'NIT Trichy', 'BITS Pilani', 'VIT Vellore'].map(s => (
                <Link
                  key={s}
                  href={`/colleges?search=${encodeURIComponent(s)}`}
                  className="text-cream/60 hover:text-cream text-sm underline underline-offset-2 decoration-cream/20 hover:decoration-cream/60 transition-all"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-ink/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/8 rounded-xl mb-3">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <div className="font-display text-3xl font-bold text-ink mb-1">{value}</div>
                <div className="text-ink/50 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Colleges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Top Ranked</p>
            <h2 className="font-display text-4xl font-bold text-ink">India&apos;s Best Colleges</h2>
          </div>
          <Link href="/colleges" className="hidden sm:flex items-center gap-1.5 text-ink/60 hover:text-accent font-medium transition-colors">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topColleges.map((college, idx) => (
            <Link
              key={college.id}
              href={`/colleges/${college.id}`}
              className="group relative bg-white rounded-2xl overflow-hidden border border-ink/8 hover:border-accent/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6"
            >
              {idx === 0 && (
                <div className="absolute top-4 right-4 bg-gold/10 text-gold text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Award className="w-3 h-3" /> #1 NIRF
                </div>
              )}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-cream">
                  <img src={college.logo} alt={college.shortName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-bold text-ink group-hover:text-accent transition-colors">
                    {college.shortName}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-ink/50">
                    <MapPin className="w-3 h-3" /> {college.city}
                  </div>
                </div>
              </div>

              <p className="text-ink/60 text-sm leading-relaxed mb-4 line-clamp-2">{college.description}</p>

              <div className="flex gap-4 text-sm">
                <div>
                  <div className="text-ink/40 text-xs mb-0.5">Rating</div>
                  <div className="flex items-center gap-1 font-bold text-ink">
                    <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                    {college.rating}
                  </div>
                </div>
                <div>
                  <div className="text-ink/40 text-xs mb-0.5">Avg Package</div>
                  <div className="flex items-center gap-1 font-bold text-ink">
                    <TrendingUp className="w-3.5 h-3.5 text-sage" />
                    {formatCurrency(college.placements.averagePackage)}
                  </div>
                </div>
                <div>
                  <div className="text-ink/40 text-xs mb-0.5">Placement</div>
                  <div className="font-bold text-ink">{college.placements.placementRate}%</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-ink text-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold mb-4">Everything You Need to Decide</h2>
            <p className="text-cream/50 text-lg max-w-xl mx-auto">
              We&apos;ve built the tools to make your college search smarter, not harder.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: 'Smart Search & Filters',
                desc: 'Filter by type, location, fees, and ratings. Find the right fit in seconds.',
                href: '/colleges',
                cta: 'Search Colleges',
              },
              {
                icon: GitCompare,
                title: 'Side-by-Side Compare',
                desc: 'Compare up to 3 colleges on fees, placements, ratings, and more.',
                href: '/compare',
                cta: 'Compare Now',
              },
              {
                icon: GraduationCap,
                title: 'Save Your Shortlist',
                desc: 'Bookmark colleges and build your personal shortlist as you explore.',
                href: '/saved',
                cta: 'View Saved',
              },
            ].map(({ icon: Icon, title, desc, href, cta }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/8 transition-colors group">
                <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
                <p className="text-cream/50 text-sm leading-relaxed mb-5">{desc}</p>
                <Link
                  href={href}
                  className="inline-flex items-center gap-1.5 text-accent hover:text-accent-light font-semibold text-sm transition-colors"
                >
                  {cta} <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink-soft text-cream/40 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-accent" />
            <span className="font-display font-bold text-cream/80">CampusLens</span>
          </div>
          <p className="text-sm">Built for the AI Software Engineer Internship Demo · 2024</p>
        </div>
      </footer>
    </div>
  )
}
