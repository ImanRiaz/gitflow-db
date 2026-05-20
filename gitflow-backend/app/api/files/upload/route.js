import { NextResponse } from 'next/server'
import prisma from '../../../../lib/db'
import { authenticate, errorResponse } from '../../../../middleware/auth-middleware'

export async function POST(request) {
  try {
    const user = authenticate(request)
    const formData = await request.formData()
    
    const repoIdStr = formData.get('repoId')
    const branchIdStr = formData.get('branchId')
    const path = formData.get('path') || '/'
    const commitMessage = formData.get('commitMessage') || 'Uploaded files'
    const files = formData.getAll('files') // Retrieves all uploaded files

    if (!repoIdStr) {
      return NextResponse.json({ error: 'repoId is required' }, { status: 400 })
    }

    const repoId = parseInt(repoIdStr)
    if (isNaN(repoId)) {
      return NextResponse.json({ error: 'Invalid repoId' }, { status: 400 })
    }

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files provided for upload' }, { status: 400 })
    }

    // Verify repository exists and user owns it
    const repo = await prisma.repository.findUnique({
      where: { id: repoId },
      include: { branches: true }
    })

    if (!repo) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 })
    }

    if (repo.ownerId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized to write to this repository' }, { status: 403 })
    }

    // Resolve branch ID
    let branchId = null
    if (branchIdStr) {
      branchId = parseInt(branchIdStr)
    } else {
      // Default to main branch
      const mainBranch = repo.branches.find(b => b.name === 'main')
      if (mainBranch) {
        branchId = mainBranch.id
      } else if (repo.branches.length > 0) {
        branchId = repo.branches[0].id
      }
    }

    if (!branchId) {
      return NextResponse.json({ error: 'No active branch found for repository' }, { status: 400 })
    }

    // Process files and create records inside a database transaction
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create a Commit record
      const commit = await tx.commit.create({
        data: {
          message: commitMessage,
          repoId,
          branchId,
          authorId: user.id,
        }
      })

      const processedFiles = []

      // 2. Loop through files and create/update versions
      for (const file of files) {
        if (!(file instanceof File)) continue

        const name = file.name
        const content = await file.text() // Read file content as string

        // Check if file already exists in this repository at the same path
        let repoFile = await tx.repoFile.findFirst({
          where: {
            name,
            path,
            repoId,
          },
          include: {
            versions: {
              orderBy: { versionNumber: 'desc' },
              take: 1
            }
          }
        })

        let versionNumber = 1
        let isNewFile = false

        if (!repoFile) {
          // Create RepoFile
          repoFile = await tx.repoFile.create({
            data: {
              name,
              path,
              repoId,
            }
          })
          isNewFile = true
        } else {
          // Increment version number
          const latestVersion = repoFile.versions[0]
          if (latestVersion) {
            versionNumber = latestVersion.versionNumber + 1
          }
        }

        // Create the FileVersion
        const fileVersion = await tx.fileVersion.create({
          data: {
            fileId: repoFile.id,
            content,
            commitId: commit.id,
            versionNumber,
          }
        })

        // Update current version of RepoFile
        await tx.repoFile.update({
          where: { id: repoFile.id },
          data: {
            currentVersionId: fileVersion.id
          }
        })

        processedFiles.push({
          fileId: repoFile.id,
          name: repoFile.name,
          versionNumber,
          versionId: fileVersion.id,
          isNewFile,
        })
      }

      // 3. Update the branch with the latest commit
      await tx.branch.update({
        where: { id: branchId },
        data: {
          latestCommitId: commit.id
        }
      })

      return {
        commit: {
          id: commit.id,
          message: commit.message,
          createdAt: commit.createdAt,
        },
        files: processedFiles,
      }
    })

    return NextResponse.json({
      message: 'Files uploaded and committed successfully',
      ...result,
    }, { status: 201 })

  } catch (error) {
    return errorResponse(error)
  }
}
