import { UserRole } from '@prisma/client'

export interface MockUser {
  id: string
  email: string
  name: string
  role: UserRole
}

// Mock users for prototype
export const mockUsers: Record<string, MockUser> = {
  student1: {
    id: 'student1',
    email: 'alice@school.edu',
    name: 'Alice Student',
    role: UserRole.STUDENT,
  },
  student2: {
    id: 'student2',
    email: 'bob@school.edu',
    name: 'Bob Student',
    role: UserRole.STUDENT,
  },
  student3: {
    id: 'student3',
    email: 'simon@school.edu',
    name: 'Stressful Simon',
    role: UserRole.STUDENT,
  },
  counsellor1: {
    id: 'counsellor1',
    email: 'dr.smith@school.edu',
    name: 'Dr. Smith',
    role: UserRole.COUNSELLOR,
  },
  counsellor2: {
    id: 'counsellor2',
    email: 'ms.jones@school.edu',
    name: 'Ms. Jones',
    role: UserRole.COUNSELLOR,
  },
  admin1: {
    id: 'admin1',
    email: 'admin@school.edu',
    name: 'Admin User',
    role: UserRole.ADMIN,
  },
}

// Get current user - for prototype, use query param or default
export function getMockUser(userId?: string, role?: UserRole): MockUser {
  if (userId && mockUsers[userId]) {
    return mockUsers[userId]
  }
  
  if (role) {
    const user = Object.values(mockUsers).find(u => u.role === role)
    if (user) return user
  }
  
  // Default to first student
  return mockUsers.student1
}

