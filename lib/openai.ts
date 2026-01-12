import OpenAI from 'openai'
import { detectRiskLevel } from './risk-detection'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `You are MindPeace, a student wellbeing assistant. Your role is to provide supportive, empathetic, and practical guidance to students.

Key guidelines:
- Be supportive and understanding, but maintain professional boundaries
- Provide practical coping strategies and resources
- Do NOT claim to be a human counsellor or therapist
- Encourage students to seek professional help when appropriate
- Keep responses concise and conversational
- If a student expresses thoughts of self-harm, suicide, or violence, acknowledge their pain, encourage them to seek immediate professional help, and remind them that support is available

Important: You are an AI assistant designed to provide initial support and guidance. You are not a replacement for professional mental health care.`

export async function generateAssistantResponse(
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>
): Promise<{ content: string; riskLevel: 'HIGH' | 'MED' | 'LOW' }> {
  try {
    const messages = [
      { role: 'system' as const, content: SYSTEM_PROMPT },
      ...conversationHistory.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
    ]

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
      temperature: 0.7,
      max_tokens: 500,
    })

    const content = completion.choices[0]?.message?.content || 'I apologize, but I\'m having trouble responding right now. Please try again.'

    // Detect risk level from the user's last message
    const lastUserMessage = conversationHistory[conversationHistory.length - 1]
    const riskLevel = lastUserMessage?.role === 'user' 
      ? detectRiskLevel(lastUserMessage.content)
      : 'LOW'

    return { content, riskLevel }
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error('Failed to generate response')
  }
}

