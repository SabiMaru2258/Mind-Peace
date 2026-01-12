import { NextRequest, NextResponse } from 'next/server'
import { requireRole } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { UserRole } from '@prisma/client'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = requireRole(req, [UserRole.STUDENT])

    const outreach = await prisma.outreach.findFirst({
      where: {
        id: params.id,
        studentId: user.id,
      },
    })

    if (!outreach) {
      return NextResponse.json({ error: 'Outreach not found' }, { status: 404 })
    }

    const updated = await prisma.outreach.update({
      where: { id: params.id },
      data: {
        readAt: new Date(),
      },
    })

    return NextResponse.json({ outreach: updated })
  } catch (error) {
    console.error('Outreach read error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

