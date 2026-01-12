'use client'

import { mockUsers } from './mock-auth'

// Helper to add user ID to fetch requests
export async function apiFetch(url: string, options: RequestInit = {}) {
  if (typeof window === 'undefined') {
    throw new Error('apiFetch can only be used client-side')
  }

  const userId = localStorage.getItem('mockUserId') || 'student1'
  
  const headers = new Headers(options.headers)
  headers.set('x-user-id', userId)
  
  return fetch(url, {
    ...options,
    headers,
  })
}

