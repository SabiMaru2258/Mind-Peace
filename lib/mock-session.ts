'use client'

import { MockUser, mockUsers, getMockUser } from './mock-auth'
import { UserRole } from '@prisma/client'

export function useMockSession(): { user: MockUser | null } {
  if (typeof window === 'undefined') {
    return { user: null }
  }

  const userId = localStorage.getItem('mockUserId')
  const user = userId ? mockUsers[userId as keyof typeof mockUsers] : null

  return { user: user || null }
}

export function getMockSessionServer(userId?: string, role?: UserRole): MockUser {
  return getMockUser(userId, role)
}

