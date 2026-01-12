'use client'

// Mock OpenAI responses for static deployment
// In a real app, this would call the OpenAI API server-side

const MOCK_RESPONSES = [
  "I understand you're going through a tough time. Remember, it's okay to feel this way. Would you like to talk more about what's on your mind?",
  "Thank you for sharing. Your feelings are valid. Have you tried any coping strategies that have helped you before?",
  "I'm here to listen and support you. Sometimes just talking about what's bothering us can help. What's been weighing on you lately?",
  "It sounds like you're dealing with a lot right now. Remember to take things one step at a time. Is there something specific you'd like help with?",
  "I appreciate you opening up. Your wellbeing matters. Have you considered reaching out to someone you trust, like a friend, family member, or counselor?",
  "It's brave of you to share what you're experiencing. What would feel helpful to you right now?",
  "I'm sorry to hear you're struggling. Remember that support is available. Would you like to explore some strategies that might help?",
]

const HIGH_RISK_RESPONSE = "I'm concerned about what you've shared. Please know that support is available, and if you're in immediate danger, please contact emergency services. You are not alone, and help is available."

export function generateMockResponse(userMessage: string, riskLevel: 'HIGH' | 'MED' | 'LOW'): string {
  if (riskLevel === 'HIGH') {
    return HIGH_RISK_RESPONSE
  }
  
  // Simple keyword matching for contextual responses
  const lowerMessage = userMessage.toLowerCase()
  
  if (lowerMessage.includes('stress') || lowerMessage.includes('stressed')) {
    return "I understand stress can be overwhelming. Let's break this down together. What's causing you the most stress right now?"
  }
  
  if (lowerMessage.includes('sad') || lowerMessage.includes('depressed')) {
    return "I'm sorry you're feeling this way. Your feelings are valid, and it's okay to not be okay. Would you like to talk about what's making you feel this way?"
  }
  
  if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety')) {
    return "Anxiety can be really challenging. Have you tried any breathing exercises or grounding techniques? I can help you explore some strategies."
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('need')) {
    return "I'm here to help. What do you need support with? Remember, seeking help is a sign of strength, not weakness."
  }
  
  // Random response from mock pool
  return MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]
}

