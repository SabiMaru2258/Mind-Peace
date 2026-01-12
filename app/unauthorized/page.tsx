import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Unauthorized</h1>
        <p className="text-gray-600 mb-8">You don't have permission to access this page.</p>
        <Link href="/role-selector">
          <Button>Go to Role Selector</Button>
        </Link>
      </div>
    </div>
  )
}

