import { NextResponse } from 'next/server'
import prisma from '../../../lib/db'
import { authenticate, errorResponse } from '../../../middleware/auth-middleware'

/**
 * POST /api/comments
 * Add a comment to a file, optionally linking it to a specific line number.
 */
export async function POST(request) {
  try {
    const user = authenticate(request)
    const { fileId, content, lineNumber } = await request.json()

    if (!fileId || !content) {
      return NextResponse.json(
        { error: 'fileId and content are required' },
        { status: 400 }
      )
    }

    const file = await prisma.repoFile.findUnique({
      where: { id: parseInt(fileId) },
      include: { repository: true }
    })

    if (!file) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    // Verify repository visibility/permissions
    if (file.repository.isPrivate) {
      if (file.repository.ownerId !== user.id) {
        return NextResponse.json({ error: 'Access denied to this repository' }, { status: 403 })
      }
    }

    const comment = await prisma.comment.create({
      data: {
        content,
        lineNumber: lineNumber ? parseInt(lineNumber) : null,
        fileId: file.id,
        userId: user.id,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          }
        }
      }
    })

    return NextResponse.json(comment, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
