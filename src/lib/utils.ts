import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
  return `₹${amount}`
}

export function formatFees(min: number, max: number): string {
  if (min === max) return formatCurrency(min) + '/yr'
  return `${formatCurrency(min)} – ${formatCurrency(max)}/yr`
}

export function getRatingColor(rating: number): string {
  if (rating >= 4.5) return 'text-sage'
  if (rating >= 4.0) return 'text-gold'
  if (rating >= 3.5) return 'text-accent'
  return 'text-red-500'
}

export function getTypeColor(type: string): string {
  const colors: Record<string, string> = {
    IIT: 'bg-blue-100 text-blue-800',
    NIT: 'bg-green-100 text-green-800',
    IIIT: 'bg-purple-100 text-purple-800',
    Private: 'bg-orange-100 text-orange-800',
    Deemed: 'bg-yellow-100 text-yellow-800',
    State: 'bg-gray-100 text-gray-800',
  }
  return colors[type] || 'bg-gray-100 text-gray-800'
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')
}
