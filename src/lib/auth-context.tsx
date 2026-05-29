'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

interface AuthContextType {
  savedColleges: string[]
  toggleSave: (collegeId: string) => void
  isSaved: (collegeId: string) => boolean
  compareList: string[]
  toggleCompare: (collegeId: string) => void
  isInCompare: (collegeId: string) => boolean
  clearCompare: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [savedColleges, setSavedColleges] = useState<string[]>([])
  const [compareList, setCompareList] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('savedColleges')
    const compare = localStorage.getItem('compareList')
    if (saved) setSavedColleges(JSON.parse(saved))
    if (compare) setCompareList(JSON.parse(compare))
  }, [])

  const toggleSave = (collegeId: string) => {
    setSavedColleges(prev => {
      const next = prev.includes(collegeId)
        ? prev.filter(id => id !== collegeId)
        : [...prev, collegeId]
      localStorage.setItem('savedColleges', JSON.stringify(next))
      return next
    })
  }

  const isSaved = (collegeId: string) => savedColleges.includes(collegeId)

  const toggleCompare = (collegeId: string) => {
    setCompareList(prev => {
      if (prev.includes(collegeId)) {
        const next = prev.filter(id => id !== collegeId)
        localStorage.setItem('compareList', JSON.stringify(next))
        return next
      }
      if (prev.length >= 3) {
        alert('You can compare up to 3 colleges at once')
        return prev
      }
      const next = [...prev, collegeId]
      localStorage.setItem('compareList', JSON.stringify(next))
      return next
    })
  }

  const isInCompare = (collegeId: string) => compareList.includes(collegeId)

  const clearCompare = () => {
    setCompareList([])
    localStorage.removeItem('compareList')
  }

  return (
    <AuthContext.Provider value={{ savedColleges, toggleSave, isSaved, compareList, toggleCompare, isInCompare, clearCompare }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
