import { NextRequest, NextResponse } from 'next/server'
import { requireRole } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { AppointmentStatus, UserRole } from '@prisma/client'
import { z } from 'zod'

const updateSchema = z.object({
  status: z.enum(['PENDING', 'ACCEPTED', 'PROPOSED', 'DECLINED']),
  proposedTimeslot: z.string().optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = requireRole(req, [UserRole.COUNSELLOR, UserRole.ADMIN])

    const body = await req.json()
    const { status, proposedTimeslot } = updateSchema.parse(body)

    const appointment = await prisma.appointmentRequest.update({
      where: { id: params.id },
      data: {
        status: status as AppointmentStatus,
        ...(proposedTimeslot && {
          timeslots: [proposedTimeslot],
        }),
      },
    })

    return NextResponse.json({ appointment })
  } catch (error) {
    console.error('Appointment update error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request', details: error.errors }, { status: 400 })
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

