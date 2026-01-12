import { NextRequest, NextResponse } from 'next/server'
import { requireRole } from '@/lib/api-auth'
import { prisma } from '@/lib/prisma'
import { generateAssistantResponse } from '@/lib/openai'
import { shouldFlagMessage, detectRiskLevel } from '@/lib/risk-detection'
import { FlagSeverity, FlagStatus, UserRole } from '@prisma/client'
import { z } from 'zod'

const chatSchema = z.object({
  conversationId: z.string().optional(),
  message: z.string().min(1).max(5000),
})

export async function POST(req: NextRequest) {
  try {
    const user = requireRole(req, [UserRole.STUDENT])

    const body = await req.json()
    const { conversationId, message } = chatSchema.parse(body)

    // Get or create conversation
    let conversation
    if (conversationId) {
      conversation = await prisma.conversation.findFirst({
        where: {
          id: conversationId,
          studentId: user.id,
        },
      })

      if (!conversation) {
        return NextResponse.json({ error: 'Conversation not found' }, { status: 404 })
      }
    } else {
      conversation = await prisma.conversation.create({
        data: {
          studentId: user.id,
        },
      })
    }

    // Save user message
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        sender: 'STUDENT',
        content: message,
      },
    })

    // Get conversation history
    const messages = await prisma.message.findMany({
      where: { conversationId: conversation.id },
      orderBy: { createdAt: 'asc' },
    })

    const conversationHistory = messages.map(msg => ({
      role: msg.sender === 'STUDENT' ? 'user' as const : 'assistant' as const,
      content: msg.content,
    }))

    // Generate AI response
    const { content: assistantResponse, riskLevel } = await generateAssistantResponse(conversationHistory)

    // Save assistant message
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        sender: 'ASSISTANT',
        content: assistantResponse,
      },
    })

    // Check if we should flag this conversation
    const shouldFlag = shouldFlagMessage(message)
    if (shouldFlag) {
      const severity = riskLevel === 'HIGH' ? FlagSeverity.HIGH : riskLevel === 'MED' ? FlagSeverity.MED : FlagSeverity.LOW
      
      await prisma.flag.create({
        data: {
          studentId: user.id,
          conversationId: conversation.id,
          severity,
          reason: `Auto-flagged based on message content. Risk level: ${riskLevel}`,
          status: FlagStatus.OPEN,
        },
      })
    }

    // Add safety message if high risk
    let responseContent = assistantResponse
    if (riskLevel === 'HIGH') {
      responseContent += '\n\n⚠️ If you are in immediate danger, please call emergency services. You are not alone, and support is available.'
    }

    return NextResponse.json({
      conversationId: conversation.id,
      message: responseContent,
      flagged: shouldFlag,
    })
  } catch (error) {
    console.error('Chat API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request', details: error.errors }, { status: 400 })
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

