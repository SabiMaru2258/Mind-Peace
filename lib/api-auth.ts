import { NextRequest } from 'next/server'
import { mockUsers } from './mock-auth'
import { MockUser } from './mock-auth'
import { UserRole } from '@prisma/client'

export function getMockUserFromRequest(req: NextRequest): MockUser | null {
  // Get userId from header or default to student1 for prototype
  const userId = req.headers.get('x-user-id') || 'student1'
  return mockUsers[userId as keyof typeof mockUsers] || mockUsers.student1
}

export function requireRole(req: NextRequest, allowedRoles: UserRole[]): MockUser {
  const user = getMockUserFromRequest(req)
  
  if (!user) {
    throw new Error('User not found')
  }

  if (!allowedRoles.includes(user.role)) {
    throw new Error('Forbidden')
  }

  return user
}

