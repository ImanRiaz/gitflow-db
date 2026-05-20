import { NextResponse } from 'next/server'
import prisma from '../../../lib/db'
import { authenticate, errorResponse } from '../../../middleware/auth-middleware'

/**
 * GET /api/repos
 * Fetch all visible repositories.
 * If authenticated, returns all public repositories plus the user's own private repositories.
 * If unauthenticated, returns only public repositories.
 */
export async function GET(request) {
  try {
    let currentUser = null
    try {
      currentUser = authenticate(request)
    } catch (e) {
      // Allow unauthenticated requests, they just won't see private repos
    }

    const repos = await prisma.repository.findMany({
      where: currentUser
        ? {
            OR: [
              { isPrivate: false },
              { ownerId: currentUser.id }
            ]
          }
        : { isPrivate: false },
      include: {
        owner: {
          select: {
            id: true,
            username: true,
            email: true,
          }
        },
        branches: {
          select: {
            id: true,
            name: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc',
      }
    })

    return NextResponse.json(repos)
  } catch (error) {
    return errorResponse(error)
  }
}

/**
 * POST /api/repos
 * Create a new repository and initialize the default 'main' branch.
 */
export async function POST(request) {
  try {
    const user = authenticate(request)
    const { name, description, isPrivate } = await request.json()

    if (!name) {
      return NextResponse.json(
        { error: 'Repository name is required' },
        { status: 400 }
      )
    }

    // Create the repository and its default main branch in a transaction
    const repo = await prisma.$transaction(async (tx) => {
      const newRepo = await tx.repository.create({
        data: {
          name,
          description: description || null,
          isPrivate: isPrivate || false,
          ownerId: user.id,
        },
      })

      // Initialize the default 'main' branch
      await tx.branch.create({
        data: {
          name: 'main',
          repoId: newRepo.id,
        },
      })

      return newRepo
    })

    // Fetch the repo with owner and branches populated
    const populatedRepo = await prisma.repository.findUnique({
      where: { id: repo.id },
      include: {
        owner: {
          select: { id: true, username: true },
        },
        branches: true,
      },
    })

    return NextResponse.json(populatedRepo, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
