import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { authenticate, errorResponse } from '../../../../middleware/auth-middleware'

/**
 * GET /api/comments/[fileId]
 * Fetch all comments associated with a file.
 */
export async function GET(request, { params }) {
  try {
    const { fileId: fileIdParam } = await params
    const fileId = parseInt(fileIdParam)

    if (isNaN(fileId)) {
      return NextResponse.json({ error: 'Invalid file ID' }, { status: 400 })
    }

    let currentUser = null
    try {
      currentUser = authenticate(request)
    } catch (e) {
      // Ignore
    }

    const file = await prisma.repoFile.findUnique({
      where: { id: fileId },
      include: { repository: true }
    })

    if (!file) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    // Verify privacy
    if (file.repository.isPrivate) {
      if (!currentUser || file.repository.ownerId !== currentUser.id) {
        return NextResponse.json({ error: 'Access denied' }, { status: 403 })
      }
    }

    // Fetch comments
    const comments = await prisma.comment.findMany({
      where: { fileId },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          }
        }
      },
      orderBy: {
        createdAt: 'asc'
      }
    })

    return NextResponse.json(comments)
  } catch (error) {
    return errorResponse(error)
  }
}
