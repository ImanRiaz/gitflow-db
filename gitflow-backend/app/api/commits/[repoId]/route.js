import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { authenticate, errorResponse } from '../../../../middleware/auth-middleware'

/**
 * GET /api/commits/[repoId]
 * Get repository commit history.
 */
export async function GET(request, { params }) {
  try {
    const { repoId: repoIdParam } = await params
    const repoId = parseInt(repoIdParam)

    if (isNaN(repoId)) {
      return NextResponse.json({ error: 'Invalid repository ID' }, { status: 400 })
    }

    let currentUser = null
    try {
      currentUser = authenticate(request)
    } catch (e) {
      // Ignore
    }

    // Verify repository exists and access permissions
    const repository = await prisma.repository.findUnique({
      where: { id: repoId }
    })

    if (!repository) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 })
    }

    if (repository.isPrivate) {
      if (!currentUser || repository.ownerId !== currentUser.id) {
        return NextResponse.json({ error: 'Access denied' }, { status: 403 })
      }
    }

    // Fetch commit history
    const commits = await prisma.commit.findMany({
      where: { repoId },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            email: true,
          }
        },
        branch: {
          select: {
            id: true,
            name: true,
          }
        },
        fileVersions: {
          include: {
            file: {
              select: {
                id: true,
                name: true,
                path: true,
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(commits)
  } catch (error) {
    return errorResponse(error)
  }
}
