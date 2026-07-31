export interface User {
  id: string
  name?: string
  email: string
  emailVerified?: Date
  image?: string
  role: 'CUSTOMER' | 'ADMIN' | 'STAFF'
  phone?: string
  createdAt: Date
  updatedAt: Date
}

export interface Reservation {
  id: string
  type: 'TABLE' | 'ROOM'
  userId: string
  date: Date
  timeSlot: string
  guests: number
  rooms?: number
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED'
  referenceCode: string
  specialRequests?: string
  dietaryNotes?: string
  createdAt: Date
  updatedAt: Date
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  category: 'SEKUWA_SPECIALS' | 'CONTINENTAL' | 'BAR_BEVERAGES'
  image?: string
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Room {
  id: string
  name: string
  type: 'STANDARD' | 'DELUXE' | 'SUITE'
  price: number
  capacity: number
  description?: string
  image?: string
  amenities: string[]
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  userId: string
  rating: number
  comment?: string
  createdAt: Date
}

export interface Contact {
  id: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  isRead: boolean
  createdAt: Date
}

export interface NavItem {
  label: string
  href: string
  dropdown?: {
    label: string
    href: string
  }[]
}

export interface TimeSlot {
  value: string
  label: string
  available: boolean
}