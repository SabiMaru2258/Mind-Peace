import { NextRequest, NextResponse } from 'next/server'
import { requireRole } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { FlagStatus, UserRole } from '@prisma/client'
import { z } from 'zod'

const updateSchema = z.object({
  status: z.enum(['OPEN', 'IN_REVIEW', 'RESOLVED']).optional(),
})

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = requireRole(req, [UserRole.COUNSELLOR, UserRole.ADMIN])

    const flag = await prisma.flag.findUnique({
      where: { id: params.id },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        conversation: {
          include: {
            messages: {
              orderBy: { createdAt: 'asc' },
            },
          },
        },
        checkin: true,
        notes: {
          include: {
            counsellor: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    if (!flag) {
      return NextResponse.json({ error: 'Flag not found' }, { status: 404 })
    }

    return NextResponse.json({ flag })
  } catch (error) {
    console.error('Flag GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = requireRole(req, [UserRole.COUNSELLOR, UserRole.ADMIN])

    const body = await req.json()
    const { status } = updateSchema.parse(body)

    const flag = await prisma.flag.update({
      where: { id: params.id },
      data: {
        ...(status && { status: status as FlagStatus }),
      },
    })

    return NextResponse.json({ flag })
  } catch (error) {
    console.error('Flag update error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request', details: error.errors }, { status: 400 })
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

