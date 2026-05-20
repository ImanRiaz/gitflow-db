import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { authenticate, errorResponse } from '../../../../middleware/auth-middleware'

/**
 * GET /api/repos/[id]
 * Get single repository details, including branches and files.
 */
export async function GET(request, { params }) {
  try {
    const { id } = await params
    const repoId = parseInt(id)

    if (isNaN(repoId)) {
      return NextResponse.json({ error: 'Invalid repository ID' }, { status: 400 })
    }

    let currentUser = null
    try {
      currentUser = authenticate(request)
    } catch (e) {
      // Ignore
    }

    const repo = await prisma.repository.findUnique({
      where: { id: repoId },
      include: {
        owner: {
          select: {
            id: true,
            username: true,
            email: true,
          }
        },
        branches: true,
        files: {
          include: {
            currentVersion: {
              select: {
                id: true,
                versionNumber: true,
                createdAt: true,
              }
            }
          }
        },
        _count: {
          select: {
            commits: true,
          }
        }
      }
    })

    if (!repo) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 })
    }

    // Verify privacy authorization
    if (repo.isPrivate) {
      if (!currentUser || repo.ownerId !== currentUser.id) {
        return NextResponse.json({ error: 'Access denied' }, { status: 403 })
      }
    }

    return NextResponse.json(repo)
  } catch (error) {
    return errorResponse(error)
  }
}

/**
 * PUT /api/repos/[id]
 * Update repository metadata.
 */
export async function PUT(request, { params }) {
  try {
    const user = authenticate(request)
    const { id } = await params
    const repoId = parseInt(id)

    if (isNaN(repoId)) {
      return NextResponse.json({ error: 'Invalid repository ID' }, { status: 400 })
    }

    const repo = await prisma.repository.findUnique({
      where: { id: repoId }
    })

    if (!repo) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 })
    }

    if (repo.ownerId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized to update this repository' }, { status: 403 })
    }

    const { name, description, isPrivate } = await request.json()

    const updatedRepo = await prisma.repository.update({
      where: { id: repoId },
      data: {
        name: name !== undefined ? name : undefined,
        description: description !== undefined ? description : undefined,
        isPrivate: isPrivate !== undefined ? isPrivate : undefined,
      }
    })

    return NextResponse.json(updatedRepo)
  } catch (error) {
    return errorResponse(error)
  }
}

/**
 * DELETE /api/repos/[id]
 * Delete repository. Cascade deletes all files, commits, branches, etc. due to schema config.
 */
export async function DELETE(request, { params }) {
  try {
    const user = authenticate(request)
    const { id } = await params
    const repoId = parseInt(id)

    if (isNaN(repoId)) {
      return NextResponse.json({ error: 'Invalid repository ID' }, { status: 400 })
    }

    const repo = await prisma.repository.findUnique({
      where: { id: repoId }
    })

    if (!repo) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 })
    }

    if (repo.ownerId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized to delete this repository' }, { status: 403 })
    }

    await prisma.repository.delete({
      where: { id: repoId }
    })

    return NextResponse.json({ message: 'Repository deleted successfully' })
  } catch (error) {
    return errorResponse(error)
  }
}
