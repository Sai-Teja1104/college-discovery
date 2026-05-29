'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { GraduationCap, BookmarkCheck, GitCompare, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const pathname = usePathname()
  const { savedColleges, compareList } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '/colleges', label: 'Explore' },
    { href: '/compare', label: 'Compare', badge: compareList.length },
    { href: '/saved', label: 'Saved', badge: savedColleges.length },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center group-hover:bg-accent-dark transition-colors">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-ink">
              Campus<span className="text-accent">Lens</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  pathname === link.href || pathname.startsWith(link.href + '/')
                    ? 'bg-ink text-cream'
                    : 'text-ink hover:bg-ink/8'
                )}
              >
                {link.label}
                {link.badge && link.badge > 0 ? (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {link.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-ink/8 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-ink/10 bg-cream">
          <div className="px-4 py-3 space-y-1">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all',
                  pathname === link.href ? 'bg-ink text-cream' : 'text-ink hover:bg-ink/8'
                )}
              >
                {link.label}
                {link.badge && link.badge > 0 ? (
                  <span className="w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {link.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
