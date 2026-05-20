import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { authenticate, errorResponse } from '../../../../middleware/auth-middleware'

/**
 * POST /api/restore/[versionId]
 * Restore a file to a previous version. Creates a new FileVersion with the target content.
 */
export async function POST(request, { params }) {
  try {
    const user = authenticate(request)
    const { versionId: versionIdParam } = await params
    const versionId = parseInt(versionIdParam)

    if (isNaN(versionId)) {
      return NextResponse.json({ error: 'Invalid version ID' }, { status: 400 })
    }

    // Fetch the target version details
    const targetVersion = await prisma.fileVersion.findUnique({
      where: { id: versionId },
      include: {
        file: {
          include: {
            repository: {
              include: { branches: true }
            },
            versions: {
              orderBy: { versionNumber: 'desc' },
              take: 1
            }
          }
        }
      }
    })

    if (!targetVersion) {
      return NextResponse.json({ error: 'Target file version not found' }, { status: 404 })
    }

    const file = targetVersion.file
    const repo = file.repository

    // Verify ownership
    if (repo.ownerId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized to restore files in this repository' }, { status: 403 })
    }

    // Resolve branch
    let branchId = null
    const mainBranch = repo.branches.find(b => b.name === 'main')
    if (mainBranch) {
      branchId = mainBranch.id
    } else if (repo.branches.length > 0) {
      branchId = repo.branches[0].id
    }

    if (!branchId) {
      return NextResponse.json({ error: 'No active branch found for repository' }, { status: 400 })
    }

    // Determine the next version number
    const latestVersion = file.versions[0]
    const nextVersionNumber = latestVersion ? latestVersion.versionNumber + 1 : 1

    const commitMessage = `Restore ${file.name} to version ${targetVersion.versionNumber}`

    // Database transaction to write the new history
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create a new Commit
      const commit = await tx.commit.create({
        data: {
          message: commitMessage,
          description: `Restored from version ID ${targetVersion.id} (originally committed at ${targetVersion.createdAt.toISOString()})`,
          repoId: repo.id,
          branchId,
          authorId: user.id,
        }
      })

      // 2. Create the NEW FileVersion with target content
      const newVersion = await tx.fileVersion.create({
        data: {
          fileId: file.id,
          content: targetVersion.content, // Copy target content
          commitId: commit.id,
          versionNumber: nextVersionNumber,
        }
      })

      // 3. Update the RepoFile's currentVersionId
      const updatedFile = await tx.repoFile.update({
        where: { id: file.id },
        data: {
          currentVersionId: newVersion.id
        },
        include: {
          currentVersion: true,
        }
      })

      // 4. Update the branch head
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
      message: `File restored successfully to version ${targetVersion.versionNumber}`,
      fileId: result.file.id,
      name: result.file.name,
      restoredVersionNumber: result.file.currentVersion.versionNumber,
      content: result.file.currentVersion.content,
      commit: {
        id: result.commit.id,
        message: result.commit.message,
        createdAt: result.commit.createdAt,
      }
    })

  } catch (error) {
    return errorResponse(error)
  }
}
