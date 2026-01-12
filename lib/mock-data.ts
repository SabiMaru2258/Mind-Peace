'use client'

// Client-side mock data storage using localStorage
// This replaces the database for GitHub Pages static deployment

export interface Checkin {
  id: string
  studentId: string
  mood: number
  stress: number
  note: string | null
  createdAt: string
}

export interface Message {
  id: string
  conversationId: string
  sender: string
  content: string
  createdAt: string
}

export interface Conversation {
  id: string
  studentId: string
  createdAt: string
}

export interface Flag {
  id: string
  studentId: string
  conversationId?: string
  checkinId?: string
  severity: 'LOW' | 'MED' | 'HIGH'
  reason: string
  status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED'
  createdAt: string
}

export interface AppointmentRequest {
  id: string
  studentId: string
  reason: string
  timeslots: string[]
  status: 'PENDING' | 'ACCEPTED' | 'PROPOSED' | 'DECLINED'
  createdAt: string
}

export interface Outreach {
  id: string
  studentId: string
  counsellorId: string
  message: string
  createdAt: string
  readAt: string | null
}

const STORAGE_KEYS = {
  checkins: 'mindpeace_checkins',
  conversations: 'mindpeace_conversations',
  messages: 'mindpeace_messages',
  flags: 'mindpeace_flags',
  appointments: 'mindpeace_appointments',
  outreaches: 'mindpeace_outreaches',
}

function getStorageData<T>(key: string): T[] {
  if (typeof window === 'undefined') return []
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function setStorageData<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

// Check-ins
export function getCheckins(studentId: string): Checkin[] {
  return getStorageData<Checkin>(STORAGE_KEYS.checkins)
    .filter(c => c.studentId === studentId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function createCheckin(checkin: Omit<Checkin, 'id' | 'createdAt'>): Checkin {
  const checkins = getStorageData<Checkin>(STORAGE_KEYS.checkins)
  const newCheckin: Checkin = {
    ...checkin,
    id: `checkin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  }
  checkins.push(newCheckin)
  setStorageData(STORAGE_KEYS.checkins, checkins)
  return newCheckin
}

// Conversations
export function getConversation(conversationId: string): Conversation | null {
  const conversations = getStorageData<Conversation>(STORAGE_KEYS.conversations)
  return conversations.find(c => c.id === conversationId) || null
}

export function createConversation(studentId: string): Conversation {
  const conversations = getStorageData<Conversation>(STORAGE_KEYS.conversations)
  const newConversation: Conversation = {
    id: `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    studentId,
    createdAt: new Date().toISOString(),
  }
  conversations.push(newConversation)
  setStorageData(STORAGE_KEYS.conversations, conversations)
  return newConversation
}

// Messages
export function getMessages(conversationId: string): Message[] {
  return getStorageData<Message>(STORAGE_KEYS.messages)
    .filter(m => m.conversationId === conversationId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
}

export function createMessage(message: Omit<Message, 'id' | 'createdAt'>): Message {
  const messages = getStorageData<Message>(STORAGE_KEYS.messages)
  const newMessage: Message = {
    ...message,
    id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  }
  messages.push(newMessage)
  setStorageData(STORAGE_KEYS.messages, messages)
  return newMessage
}

// Flags
export function getFlags(): Flag[] {
  return getStorageData<Flag>(STORAGE_KEYS.flags)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function createFlag(flag: Omit<Flag, 'id' | 'createdAt'>): Flag {
  const flags = getStorageData<Flag>(STORAGE_KEYS.flags)
  const newFlag: Flag = {
    ...flag,
    id: `flag_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  }
  flags.push(newFlag)
  setStorageData(STORAGE_KEYS.flags, flags)
  return newFlag
}

export function updateFlag(flagId: string, updates: Partial<Flag>): Flag | null {
  const flags = getStorageData<Flag>(STORAGE_KEYS.flags)
  const index = flags.findIndex(f => f.id === flagId)
  if (index === -1) return null
  flags[index] = { ...flags[index], ...updates }
  setStorageData(STORAGE_KEYS.flags, flags)
  return flags[index]
}

// Appointments
export function getAppointments(studentId?: string): AppointmentRequest[] {
  const appointments = getStorageData<AppointmentRequest>(STORAGE_KEYS.appointments)
  if (studentId) {
    return appointments.filter(a => a.studentId === studentId)
  }
  return appointments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function createAppointment(appointment: Omit<AppointmentRequest, 'id' | 'createdAt'>): AppointmentRequest {
  const appointments = getStorageData<AppointmentRequest>(STORAGE_KEYS.appointments)
  const newAppointment: AppointmentRequest = {
    ...appointment,
    id: `appt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  }
  appointments.push(newAppointment)
  setStorageData(STORAGE_KEYS.appointments, appointments)
  return newAppointment
}

// Outreach
export function getOutreaches(studentId?: string): Outreach[] {
  const outreaches = getStorageData<Outreach>(STORAGE_KEYS.outreaches)
  if (studentId) {
    return outreaches.filter(o => o.studentId === studentId)
  }
  return outreaches.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function createOutreach(outreach: Omit<Outreach, 'id' | 'createdAt' | 'readAt'>): Outreach {
  const outreaches = getStorageData<Outreach>(STORAGE_KEYS.outreaches)
  const newOutreach: Outreach = {
    ...outreach,
    id: `outreach_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    readAt: null,
  }
  outreaches.push(newOutreach)
  setStorageData(STORAGE_KEYS.outreaches, outreaches)
  return newOutreach
}

