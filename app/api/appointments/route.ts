import { NextRequest, NextResponse } from 'next/server'
import { requireRole, getMockUserFromRequest } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { AppointmentStatus, UserRole } from '@prisma/client'
import { z } from 'zod'

const appointmentSchema = z.object({
  reason: z.string().min(1).max(2000),
  timeslots: z.array(z.string()),
})

export async function POST(req: NextRequest) {
  try {
    const user = requireRole(req, [UserRole.STUDENT])

    const body = await req.json()
    const { reason, timeslots } = appointmentSchema.parse(body)

    const appointment = await prisma.appointmentRequest.create({
      data: {
        studentId: user.id,
        reason,
        timeslots: timeslots as any,
        status: AppointmentStatus.PENDING,
      },
    })

    return NextResponse.json({ appointment })
  } catch (error) {
    console.error('Appointment API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request', details: error.errors }, { status: 400 })
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const user = getMockUserFromRequest(req)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (user.role === UserRole.STUDENT) {
      const appointments = await prisma.appointmentRequest.findMany({
        where: { studentId: user.id },
        orderBy: { createdAt: 'desc' },
      })
      return NextResponse.json({ appointments })
    } else if (user.role === UserRole.COUNSELLOR || user.role === UserRole.ADMIN) {
      const appointments = await prisma.appointmentRequest.findMany({
        include: {
          student: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      })
      return NextResponse.json({ appointments })
    }

    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  } catch (error) {
    console.error('Appointment GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

