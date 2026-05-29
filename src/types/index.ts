export interface College {
  id: string
  name: string
  shortName: string
  location: string
  city: string
  state: string
  type: 'IIT' | 'NIT' | 'IIIT' | 'Private' | 'Deemed' | 'State'
  established: number
  fees: {
    min: number
    max: number
    currency: string
  }
  rating: number
  totalRatings: number
  image: string
  logo: string
  description: string
  ranking: {
    nirf: number
    qs?: number
  }
  placements: {
    averagePackage: number
    highestPackage: number
    placementRate: number
    topRecruiters: string[]
  }
  courses: Course[]
  facilities: string[]
  tags: string[]
  accreditation: string[]
  website: string
  isSaved?: boolean
}

export interface Course {
  id: string
  name: string
  duration: string
  fees: number
  seats: number
  eligibility: string
}

export interface Review {
  id: string
  collegeId: string
  userId: string
  userName: string
  avatar: string
  rating: number
  title: string
  content: string
  pros: string[]
  cons: string[]
  batch: string
  course: string
  createdAt: string
  helpful: number
}

export interface FilterState {
  search: string
  type: string[]
  location: string[]
  feeRange: [number, number]
  rating: number
  sortBy: 'ranking' | 'fees-low' | 'fees-high' | 'rating' | 'placements'
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  savedColleges: string[]
}

export interface CompareItem {
  collegeId: string
  college: College
}
