import { NextResponse } from 'next/server'
import { verifyToken } from '../lib/auth'

/**
 * Authenticates a request by checking the Authorization header for a valid JWT Bearer token.
 * Throws an error with a status code property if unauthorized.
 */
export function authenticate(request) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const error = new Error('Authentication required')
    error.status = 401
    throw error
  }

  const token = authHeader.split(' ')[1]
  const decoded = verifyToken(token)
  if (!decoded) {
    const error = new Error('Invalid or expired token')
    error.status = 401
    throw error
  }

  return decoded // returns { id, username, email }
}

/**
 * Helper to standardise API error responses.
 */
export function errorResponse(error, fallbackStatus = 500) {
  const status = error.status || fallbackStatus
  const message = error.message || 'Internal Server Error'
  return NextResponse.json({ error: message }, { status })
}
