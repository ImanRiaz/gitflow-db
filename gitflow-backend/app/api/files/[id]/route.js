import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { authenticate, errorResponse } from '../../../../middleware/auth-middleware'

/**
 * GET /api/files/[id]
 * Read a file, returning its metadata and current version's content.
 */
export async function GET(request, { params }) {
  try {
    const { id } = await params
    const fileId = parseInt(id)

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
      include: {
        repository: true,
        currentVersion: true,
      }
    })

    if (!file) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    // Verify privacy authorization
    if (file.repository.isPrivate) {
      if (!currentUser || file.repository.ownerId !== currentUser.id) {
        return NextResponse.json({ error: 'Access denied' }, { status: 403 })
      }
    }

    return NextResponse.json({
      id: file.id,
      name: file.name,
      path: file.path,
      repoId: file.repoId,
      currentVersionId: file.currentVersionId,
      content: file.currentVersion?.content || '',
      versionNumber: file.currentVersion?.versionNumber || 0,
      createdAt: file.createdAt,
      updatedAt: file.updatedAt,
    })
  } catch (error) {
    return errorResponse(error)
  }
}

/**
 * PUT /api/files/[id]
 * Edit a file's content. Creates a new FileVersion and Commit.
 */
export async function PUT(request, { params }) {
  try {
    const user = authenticate(request)
    const { id } = await params
    const fileId = parseInt(id)

    if (isNaN(fileId)) {
      return NextResponse.json({ error: 'Invalid file ID' }, { status: 400 })
    }

    const file = await prisma.repoFile.findUnique({
      where: { id: fileId },
      include: {
        repository: {
          include: { branches: true }
        },
        versions: {
          orderBy: { versionNumber: 'desc' },
          take: 1
        }
      }
    })

    if (!file) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    if (file.repository.ownerId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized to edit files in this repository' }, { status: 403 })
    }

    const { content, commitMessage, branchId: reqBranchId } = await request.json()

    if (content === undefined) {
      return NextResponse.json({ error: 'Content is required to update file' }, { status: 400 })
    }

    // Resolve branch ID
    let branchId = null
    if (reqBranchId) {
      branchId = parseInt(reqBranchId)
    } else {
      // Try to find main branch, otherwise use first branch
      const mainBranch = file.repository.branches.find(b => b.name === 'main')
      if (mainBranch) {
        branchId = mainBranch.id
      } else if (file.repository.branches.length > 0) {
        branchId = file.repository.branches[0].id
      }
    }

    if (!branchId) {
      return NextResponse.json({ error: 'No active branch found for repository' }, { status: 400 })
    }

    const latestVersion = file.versions[0]
    const nextVersionNumber = latestVersion ? latestVersion.versionNumber + 1 : 1
    const defaultCommitMsg = `Update ${file.name}`

    // Database transaction to keep everything in sync
    const updated = await prisma.$transaction(async (tx) => {
      // 1. Create Commit
      const commit = await tx.commit.create({
        data: {
          message: commitMessage || defaultCommitMsg,
          repoId: file.repoId,
          branchId,
          authorId: user.id,
        }
      })

      // 2. Create FileVersion
      const fileVersion = await tx.fileVersion.create({
        data: {
          fileId: file.id,
          content,
          commitId: commit.id,
          versionNumber: nextVersionNumber,
        }
      })

      // 3. Update currentVersionId of RepoFile
      const updatedFile = await tx.repoFile.update({
        where: { id: file.id },
        data: {
          currentVersionId: fileVersion.id,
        },
        include: {
          currentVersion: true,
        }
      })

      // 4. Update the branch with latest commit
      await tx.branch.update({
        where: { id: branchId },
        data: {
          latestCommitId: commit.id
        }
      })

      return {
        file: updatedFile,
        commit,
      }
    })

    return NextResponse.json({
      message: 'File updated successfully',
      fileId: updated.file.id,
      name: updated.file.name,
      currentVersionId: updated.file.currentVersionId,
      versionNumber: updated.file.currentVersion.versionNumber,
      content: updated.file.currentVersion.content,
      commit: {
        id: updated.commit.id,
        message: updated.commit.message,
        createdAt: updated.commit.createdAt,
      }
    })

  } catch (error) {
    return errorResponse(error)
  }
}

/**
 * DELETE /api/files/[id]
 * Delete a file and its history (cascades automatically to FileVersion due to schema).
 */
export async function DELETE(request, { params }) {
  try {
    const user = authenticate(request)
    const { id } = await params
    const fileId = parseInt(id)

    if (isNaN(fileId)) {
      return NextResponse.json({ error: 'Invalid file ID' }, { status: 400 })
    }

    const file = await prisma.repoFile.findUnique({
      where: { id: fileId },
      include: { repository: true }
    })

    if (!file) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    if (file.repository.ownerId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized to delete this file' }, { status: 403 })
    }

    // Delete the file. FileVersions and Comments are cascade deleted.
    await prisma.repoFile.delete({
      where: { id: fileId }
    })

    return NextResponse.json({ message: 'File and its history deleted successfully' })
  } catch (error) {
    return errorResponse(error)
  }
}
