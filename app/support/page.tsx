'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMockSession } from '@/lib/mock-session'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { apiFetch } from '@/lib/api-client'

interface Outreach {
  id: string
  message: string
  createdAt: string
  counsellor: {
    name: string
  }
  readAt: string | null
}

interface Appointment {
  id: string
  reason: string
  status: string
  createdAt: string
}

export default function SupportPage() {
  const { user } = useMockSession()
  const router = useRouter()
  const [outreaches, setOutreaches] = useState<Outreach[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/role-selector')
      return
    }

    Promise.all([
      apiFetch('/api/outreach').then(res => res.json()),
      apiFetch('/api/appointments').then(res => res.json()),
    ])
      .then(([outreachData, appointmentData]) => {
        setOutreaches(outreachData.outreaches || [])
        setAppointments(appointmentData.appointments || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching data:', err)
        setLoading(false)
      })
  }, [user, router])

  if (!user) {
    return null
  }

  const pendingAppointments = appointments.filter(a => a.status === 'PENDING')
  const activeCases = pendingAppointments.length > 0 || outreaches.length > 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Support Team</h1>

        {loading ? (
          <Card>
            <CardContent className="py-8">
              <p className="text-center text-gray-500">Loading...</p>
            </CardContent>
          </Card>
        ) : activeCases ? (
          <div className="space-y-6">
            {pendingAppointments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Your Request is Being Reviewed</CardTitle>
                  <CardDescription>Your counselling appointment request is pending</CardDescription>
                </CardHeader>
                <CardContent>
                  {pendingAppointments.map((apt) => (
                    <div key={apt.id} className="border-t pt-4 mt-4 first:border-t-0 first:pt-0 first:mt-0">
                      <p className="text-sm text-gray-600 mb-2">Status: <span className="font-semibold">{apt.status}</span></p>
                      <p className="text-gray-800">{apt.reason}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {outreaches.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Messages from Support Team</CardTitle>
                  <CardDescription>Messages from your counsellors</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {outreaches.map((outreach) => (
                      <div key={outreach.id} className="border-l-4 border-primary pl-4 py-2">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-semibold">{outreach.counsellor.name}</p>
                          {!outreach.readAt && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">New</span>
                          )}
                        </div>
                        <p className="text-gray-800">{outreach.message}</p>
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(outreach.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-gray-500">No active support cases at the moment.</p>
              <p className="text-sm text-gray-400 mt-2">
                Your support team will reach out if they need to connect with you.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

