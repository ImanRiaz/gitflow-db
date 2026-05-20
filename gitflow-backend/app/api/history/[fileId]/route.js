import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { authenticate, errorResponse } from '../../../../middleware/auth-middleware'

/**
 * GET /api/history/[fileId]
 * Get version history of a file.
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

    // Fetch version history
    const history = await prisma.fileVersion.findMany({
      where: { fileId },
      include: {
        commit: {
          include: {
            author: {
              select: {
                id: true,
                username: true,
                email: true,
              }
            }
          }
        }
      },
      orderBy: {
        versionNumber: 'desc'
      }
    })

    return NextResponse.json(history)
  } catch (error) {
    return errorResponse(error)
  }
}
