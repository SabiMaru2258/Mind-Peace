/**
 * Simple keyword-based risk detection for messages
 * In production, consider using more sophisticated NLP or moderation APIs
 */

const HIGH_RISK_KEYWORDS = [
  'suicide', 'kill myself', 'end my life', 'want to die', 'not worth living',
  'self harm', 'cutting', 'hurting myself', 'harm myself',
  'abuse', 'abused', 'abusing me', 'hurt me',
  'violence', 'violent', 'hurt someone', 'kill someone',
  'overdose', 'take pills', 'end it all'
]

const MEDIUM_RISK_KEYWORDS = [
  'hopeless', 'nothing matters', 'can\'t go on', 'give up',
  'depressed', 'hate myself', 'worthless', 'useless'
]

export function detectRiskLevel(content: string): 'HIGH' | 'MED' | 'LOW' {
  const lowerContent = content.toLowerCase()

  // Check for high-risk keywords
  for (const keyword of HIGH_RISK_KEYWORDS) {
    if (lowerContent.includes(keyword)) {
      return 'HIGH'
    }
  }

  // Check for medium-risk keywords
  for (const keyword of MEDIUM_RISK_KEYWORDS) {
    if (lowerContent.includes(keyword)) {
      return 'MED'
    }
  }

  return 'LOW'
}

export function shouldFlagMessage(content: string, stressLevel?: number): boolean {
  const riskLevel = detectRiskLevel(content)
  
  // Flag if high risk in message OR stress level >= 9
  return riskLevel === 'HIGH' || (stressLevel !== undefined && stressLevel >= 9)
}

