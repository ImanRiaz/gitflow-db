import { NextResponse } from 'next/server'
import prisma from '../../../lib/db'
import { authenticate, errorResponse } from '../../../middleware/auth-middleware'

/**
 * POST /api/commits
 * Create a new commit manually.
 */
export async function POST(request) {
  try {
    const user = authenticate(request)
    const { repoId, message, description, branchId: reqBranchId } = await request.json()

    if (!repoId || !message) {
      return NextResponse.json(
        { error: 'repoId and message are required' },
        { status: 400 }
      )
    }

    const repository = await prisma.repository.findUnique({
      where: { id: parseInt(repoId) },
      include: { branches: true }
    })

    if (!repository) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 })
    }

    if (repository.ownerId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized to commit to this repository' }, { status: 403 })
    }

    // Resolve branch
    let branchId = null
    if (reqBranchId) {
      branchId = parseInt(reqBranchId)
    } else {
      const mainBranch = repository.branches.find(b => b.name === 'main')
      if (mainBranch) {
        branchId = mainBranch.id
      } else if (repository.branches.length > 0) {
        branchId = repository.branches[0].id
      }
    }

    if (!branchId) {
      return NextResponse.json({ error: 'No active branch found for repository' }, { status: 400 })
    }

    // Create the commit
    const commit = await prisma.$transaction(async (tx) => {
      const newCommit = await tx.commit.create({
        data: {
          message,
          description: description || null,
          repoId: repository.id,
          branchId,
          authorId: user.id,
        }
      })

      // Update the branch head
      await tx.branch.update({
        where: { id: branchId },
        data: {
          latestCommitId: newCommit.id
        }
      })

      return newCommit
    })

    return NextResponse.json(commit, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
