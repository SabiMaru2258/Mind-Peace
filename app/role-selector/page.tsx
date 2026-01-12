'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { UserRole } from '@prisma/client'
import { mockUsers } from '@/lib/mock-auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function RoleSelector() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)

  const handleSelectRole = (role: UserRole) => {
    const user = Object.values(mockUsers).find(u => u.role === role)
    if (user) {
      // Store in localStorage for prototype
      localStorage.setItem('mockUserId', user.id)
      localStorage.setItem('mockUserRole', user.role)
      
      // Redirect based on role
      if (role === UserRole.STUDENT) {
        router.push('/app')
      } else if (role === UserRole.COUNSELLOR) {
        router.push('/counsellor')
      } else if (role === UserRole.ADMIN) {
        router.push('/admin/users')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-3xl text-center">MindPeace Prototype</CardTitle>
          <CardDescription className="text-center">
            Select a role to continue (No authentication required)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card 
              className={`cursor-pointer transition-all hover:shadow-lg ${selectedRole === UserRole.STUDENT ? 'ring-2 ring-primary' : ''}`}
              onClick={() => setSelectedRole(UserRole.STUDENT)}
            >
              <CardHeader>
                <CardTitle className="text-xl">Student</CardTitle>
                <CardDescription>Access chat, check-ins, and support</CardDescription>
              </CardHeader>
            </Card>
            
            <Card 
              className={`cursor-pointer transition-all hover:shadow-lg ${selectedRole === UserRole.COUNSELLOR ? 'ring-2 ring-primary' : ''}`}
              onClick={() => setSelectedRole(UserRole.COUNSELLOR)}
            >
              <CardHeader>
                <CardTitle className="text-xl">Counsellor</CardTitle>
                <CardDescription>Monitor flags and student cases</CardDescription>
              </CardHeader>
            </Card>
            
            <Card 
              className={`cursor-pointer transition-all hover:shadow-lg ${selectedRole === UserRole.ADMIN ? 'ring-2 ring-primary' : ''}`}
              onClick={() => setSelectedRole(UserRole.ADMIN)}
            >
              <CardHeader>
                <CardTitle className="text-xl">Admin</CardTitle>
                <CardDescription>Manage users and system</CardDescription>
              </CardHeader>
            </Card>
          </div>
          
          {selectedRole && (
            <div className="pt-4">
              <Button 
                className="w-full" 
                onClick={() => handleSelectRole(selectedRole)}
              >
                Continue as {selectedRole}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

