import { NextRequest, NextResponse } from 'next/server'
import { requireRole } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { FlagSeverity, FlagStatus, UserRole } from '@prisma/client'
import { z } from 'zod'

const checkinSchema = z.object({
  mood: z.number().min(1).max(5),
  stress: z.number().min(1).max(10),
  note: z.string().max(1000).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const user = requireRole(req, [UserRole.STUDENT])

    const body = await req.json()
    const { mood, stress, note } = checkinSchema.parse(body)

    // Create check-in
    const checkin = await prisma.checkin.create({
      data: {
        studentId: user.id,
        mood,
        stress,
        note: note || null,
      },
    })

    // Flag if stress >= 9
    if (stress >= 9) {
      await prisma.flag.create({
        data: {
          studentId: user.id,
          checkinId: checkin.id,
          severity: FlagSeverity.HIGH,
          reason: `High stress level reported: ${stress}/10`,
          status: FlagStatus.OPEN,
        },
      })
    }

    return NextResponse.json({ checkin })
  } catch (error) {
    console.error('Check-in API error:', error)
    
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
    const user = requireRole(req, [UserRole.STUDENT])

    const checkins = await prisma.checkin.findMany({
      where: { studentId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 14, // Last 14 days
    })

    return NextResponse.json({ checkins })
  } catch (error) {
    console.error('Check-in GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

