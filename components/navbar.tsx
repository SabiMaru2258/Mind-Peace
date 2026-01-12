'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMockSession } from '@/lib/mock-session'
import { Button } from '@/components/ui/button'
import { UserRole } from '@prisma/client'

export function Navbar() {
  const { user } = useMockSession()
  const router = useRouter()

  if (!user) {
    return null
  }

  const role = user.role

  const studentLinks = [
    { href: '/app', label: 'Dashboard' },
    { href: '/chat', label: 'Chat' },
    { href: '/checkin', label: 'Check-in' },
    { href: '/support', label: 'Support' },
  ]

  const counsellorLinks = [
    { href: '/counsellor', label: 'Dashboard' },
    { href: '/counsellor/flags', label: 'Flag Queue' },
  ]

  const adminLinks = [
    ...counsellorLinks,
    { href: '/admin/users', label: 'Users' },
  ]

  const links = role === UserRole.ADMIN 
    ? adminLinks 
    : role === UserRole.COUNSELLOR 
    ? counsellorLinks 
    : studentLinks

  const handleSignOut = () => {
    localStorage.removeItem('mockUserId')
    localStorage.removeItem('mockUserRole')
    router.push('/role-selector')
  }

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-primary">
              MindPeace
            </Link>
            <div className="flex space-x-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">{user.name}</span>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              Switch Role
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
