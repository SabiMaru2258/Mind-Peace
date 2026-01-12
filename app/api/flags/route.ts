import { NextRequest, NextResponse } from 'next/server'
import { requireRole } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { UserRole } from '@prisma/client'

export async function GET(req: NextRequest) {
  try {
    const user = requireRole(req, [UserRole.COUNSELLOR, UserRole.ADMIN])

    const { searchParams } = new URL(req.url)
    const severity = searchParams.get('severity')
    const status = searchParams.get('status')

    const flags = await prisma.flag.findMany({
      where: {
        ...(severity && { severity: severity as any }),
        ...(status && { status: status as any }),
      },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        conversation: {
          select: {
            id: true,
          },
        },
        checkin: {
          select: {
            id: true,
            stress: true,
            mood: true,
          },
        },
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
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ flags })
  } catch (error) {
    console.error('Flags GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

