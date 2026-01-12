'use client'

import { mockUsers } from './mock-auth'
import { 
  getCheckins, createCheckin, 
  getConversation, createConversation, 
  getMessages, createMessage,
  getFlags, createFlag, updateFlag,
  getAppointments, createAppointment,
  getOutreaches, createOutreach,
  type Checkin, type Message, type Flag, type AppointmentRequest, type Outreach
} from './mock-data'
import { detectRiskLevel, shouldFlagMessage } from './risk-detection'
import { generateMockResponse } from './mock-openai'

// Mock API client for static deployment
// Replaces real API calls with localStorage-based functions

export async function apiFetch(url: string, options?: RequestInit) {
  // Get user from localStorage
  const userId = typeof window !== 'undefined' ? localStorage.getItem('mockUserId') || 'student1' : 'student1'
  const user = mockUsers[userId as keyof typeof mockUsers] || mockUsers.student1

  // Parse URL and route to appropriate handler
  const urlObj = new URL(url, 'http://localhost')
  const path = urlObj.pathname

  try {
    // Check-in routes
    if (path === '/api/checkin') {
      if (options?.method === 'POST') {
        const body = JSON.parse(options.body as string)
        const checkin = createCheckin({
          studentId: user.id,
          mood: body.mood,
          stress: body.stress,
          note: body.note || null,
        })
        
        // Flag if stress >= 9
        if (body.stress >= 9) {
          createFlag({
            studentId: user.id,
            checkinId: checkin.id,
            severity: 'HIGH',
            reason: `High stress level reported: ${body.stress}/10`,
            status: 'OPEN',
          })
        }
        
        return new Response(JSON.stringify({ checkin }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      } else {
        const checkins = getCheckins(user.id).slice(0, 14)
        return new Response(JSON.stringify({ checkins }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
    }

    // Chat route
    if (path === '/api/chat' && options?.method === 'POST') {
      const body = JSON.parse(options.body as string)
      let conversation = body.conversationId 
        ? getConversation(body.conversationId)
        : null
      
      if (!conversation) {
        conversation = createConversation(user.id)
      }

      // Save user message
      createMessage({
        conversationId: conversation.id,
        sender: 'STUDENT',
        content: body.message,
      })

      // Generate mock response
      const riskLevel = detectRiskLevel(body.message)
      const response = generateMockResponse(body.message, riskLevel)

      // Save assistant message
      createMessage({
        conversationId: conversation.id,
        sender: 'ASSISTANT',
        content: response,
      })

      // Flag if needed
      const shouldFlag = shouldFlagMessage(body.message)
      if (shouldFlag) {
        createFlag({
          studentId: user.id,
          conversationId: conversation.id,
          severity: riskLevel === 'HIGH' ? 'HIGH' : riskLevel === 'MED' ? 'MED' : 'LOW',
          reason: `Auto-flagged based on message content. Risk level: ${riskLevel}`,
          status: 'OPEN',
        })
      }

      return new Response(JSON.stringify({
        conversationId: conversation.id,
        message: response,
        flagged: shouldFlag,
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Flags route
    if (path === '/api/flags') {
      const flags = getFlags()
      return new Response(JSON.stringify({ flags }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Flag detail route
    if (path.startsWith('/api/flags/')) {
      const flagId = path.split('/')[3]
      const flags = getFlags()
      const flag = flags.find(f => f.id === flagId)
      
      if (!flag) {
        return new Response(JSON.stringify({ error: 'Flag not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      if (options?.method === 'PATCH') {
        const body = JSON.parse(options.body as string)
        const updated = updateFlag(flagId, body)
        return new Response(JSON.stringify({ flag: updated }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      return new Response(JSON.stringify({ flag }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Appointments route
    if (path === '/api/appointments') {
      if (options?.method === 'POST') {
        const body = JSON.parse(options.body as string)
        const appointment = createAppointment({
          studentId: user.id,
          reason: body.reason,
          timeslots: body.timeslots,
          status: 'PENDING',
        })
        return new Response(JSON.stringify({ appointment }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      } else {
        const appointments = user.role === 'STUDENT' 
          ? getAppointments(user.id)
          : getAppointments()
        return new Response(JSON.stringify({ appointments }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
    }

    // Outreach route
    if (path === '/api/outreach') {
      if (options?.method === 'POST') {
        const body = JSON.parse(options.body as string)
        const outreach = createOutreach({
          studentId: body.studentId,
          counsellorId: user.id,
          message: body.message,
        })
        return new Response(JSON.stringify({ outreach }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      } else {
        const outreaches = user.role === 'STUDENT'
          ? getOutreaches(user.id)
          : getOutreaches()
        return new Response(JSON.stringify({ outreaches }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
    }

    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Mock API error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
