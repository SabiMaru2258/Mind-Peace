import { NextRequest, NextResponse } from 'next/server'
import { requireRole } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { UserRole } from '@prisma/client'
import { z } from 'zod'

const noteSchema = z.object({
  note: z.string().min(1).max(5000),
})

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = requireRole(req, [UserRole.COUNSELLOR, UserRole.ADMIN])

    const body = await req.json()
    const { note } = noteSchema.parse(body)

    const flag = await prisma.flag.findUnique({
      where: { id: params.id },
    })

    if (!flag) {
      return NextResponse.json({ error: 'Flag not found' }, { status: 404 })
    }

    const counsellorNote = await prisma.counsellorNote.create({
      data: {
        flagId: params.id,
        counsellorId: user.id,
        note,
      },
    })

    return NextResponse.json({ note: counsellorNote })
  } catch (error) {
    console.error('Note creation error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request', details: error.errors }, { status: 400 })
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

