import { NextRequest, NextResponse } from 'next/server'
import { requireRole, getMockUserFromRequest } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { UserRole } from '@prisma/client'
import { z } from 'zod'

const outreachSchema = z.object({
  studentId: z.string(),
  message: z.string().min(1).max(2000),
})

export async function POST(req: NextRequest) {
  try {
    const user = requireRole(req, [UserRole.COUNSELLOR, UserRole.ADMIN])

    const body = await req.json()
    const { studentId, message } = outreachSchema.parse(body)

    // Verify student exists and is actually a student
    const student = await prisma.user.findUnique({
      where: { id: studentId, role: UserRole.STUDENT },
    })

    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    const outreach = await prisma.outreach.create({
      data: {
        studentId,
        counsellorId: user.id,
        message,
      },
    })

    return NextResponse.json({ outreach })
  } catch (error) {
    console.error('Outreach API error:', error)
    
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
      const outreaches = await prisma.outreach.findMany({
        where: { studentId: user.id },
        include: {
          counsellor: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      })
      return NextResponse.json({ outreaches })
    } else if (user.role === UserRole.COUNSELLOR || user.role === UserRole.ADMIN) {
      const outreaches = await prisma.outreach.findMany({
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
      return NextResponse.json({ outreaches })
    }

    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  } catch (error) {
    console.error('Outreach GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

