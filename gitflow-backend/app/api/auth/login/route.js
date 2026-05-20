import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { comparePassword, generateToken } from '../../../../lib/auth'
import { errorResponse } from '../../../../middleware/auth-middleware'

export async function POST(request) {
  try {
    const { email, username, password } = await request.json()

    if ((!email && !username) || !password) {
      return NextResponse.json(
        { error: 'Email/Username and password are required' },
        { status: 400 }
      )
    }

    // Find user by email or username
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          email ? { email } : undefined,
          username ? { username } : undefined,
        ].filter(Boolean),
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Compare passwords
    const isMatch = await comparePassword(password, user.password)
    if (!isMatch) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Generate JWT token
    const token = generateToken(user)

    return NextResponse.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    })

  } catch (error) {
    return errorResponse(error)
  }
}
