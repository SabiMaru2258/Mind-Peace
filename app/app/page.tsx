'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMockSession } from '@/lib/mock-session'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { apiFetch } from '@/lib/api-client'

interface Checkin {
  id: string
  mood: number
  stress: number
  note: string | null
  createdAt: string
}

export default function StudentDashboard() {
  const { user } = useMockSession()
  const router = useRouter()
  const [checkins, setCheckins] = useState<Checkin[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/role-selector')
      return
    }

    // Fetch recent check-ins
    apiFetch('/api/checkin')
      .then(res => res.json())
      .then(data => {
        setCheckins(data.checkins || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching check-ins:', err)
        setLoading(false)
      })
  }, [user, router])

  if (!user) {
    return null
  }

  const latestCheckin = checkins[0]
  const avgStress = checkins.length > 0
    ? Math.round(checkins.reduce((sum, c) => sum + c.stress, 0) / checkins.length)
    : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Student Dashboard</h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Check-in</CardTitle>
              <CardDescription>Record your mood and stress level</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/checkin">
                <Button className="w-full">Check-in Now</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Chat Support</CardTitle>
              <CardDescription>Talk to MindPeace Assistant</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/chat">
                <Button className="w-full" variant="outline">Start Chat</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Support Team</CardTitle>
              <CardDescription>View your case status</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/support">
                <Button className="w-full" variant="outline">View Support</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {loading ? (
          <Card>
            <CardContent className="py-8">
              <p className="text-center text-gray-500">Loading...</p>
            </CardContent>
          </Card>
        ) : latestCheckin ? (
          <Card>
            <CardHeader>
              <CardTitle>Latest Check-in</CardTitle>
              <CardDescription>Your most recent wellbeing check</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Mood</p>
                  <p className="text-2xl font-bold">{latestCheckin.mood}/5</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Stress Level</p>
                  <p className="text-2xl font-bold">{latestCheckin.stress}/10</p>
                </div>
                {latestCheckin.note && (
                  <div>
                    <p className="text-sm text-gray-600">Note</p>
                    <p className="text-gray-800">{latestCheckin.note}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Average Stress (Last {checkins.length} check-ins)</p>
                  <p className="text-2xl font-bold">{avgStress}/10</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-8">
              <p className="text-center text-gray-500">No check-ins yet. Start by doing a quick check-in!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

