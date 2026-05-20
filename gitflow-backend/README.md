# GitFlow Backend

GitFlow Backend is a GitHub-like Version Control System backend built using Next.js, MySQL, Prisma ORM, and JWT authentication.

The system is designed as a database-driven educational version control platform where users can create repositories, upload files, manage commits, track version history, restore previous versions, and comment on files.

This project focuses on SQL database relationships and version tracking concepts rather than implementing a real Git engine.

---

# Tech Stack

* Backend: Next.js API Routes
* Database: MySQL
* ORM: Prisma
* Authentication: JWT + bcryptjs
* File Upload Handling: Native Next.js formData()
* Environment Variables: dotenv

---

# Features

## Authentication

* User Signup
* User Login
* JWT Authentication
* Protected API Routes

## Repository Management

* Create Repository
* Update Repository
* Delete Repository
* Repository Visibility Support

## File Management

* Upload Files
* Edit Files
* Delete Files
* Drag & Drop Upload Support
* Monaco Editor Compatible APIs

## Version Control

* Commit Creation
* Commit History
* File Version Tracking
* Restore Previous Versions
* Non-destructive Restore System

## Comments

* Add Comments on Files
* Line-based Comments
* Fetch Comments Per File

---

# Database Models

* User
* Repository
* Branch
* RepoFile
* FileVersion
* Commit
* Comment

---

# Important Version Control Logic

Files are never overwritten.

Every time a file is edited:

1. A new FileVersion record is created
2. A new Commit is generated
3. Previous versions remain محفوظ in the database
4. Current file version reference is updated

Restoring a version also creates a new FileVersion entry to preserve complete history integrity.

---

# Project Structure

```bash
gitflow-backend/
│
├── app/api
├── prisma
├── lib
├── middleware
├── services
├── utils
```

---

# Setup Instructions

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Configure Environment Variables

Create a `.env` file:

```env
DATABASE_URL="mysql://root:password@localhost:3306/gitflow"
JWT_SECRET="your_secret_key"
```

---

## 3. Run Prisma Migration

```bash
npx prisma migrate dev
```

---

## 4. Start Development Server

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:3000
```

---

# API Routes

## Auth

* POST /api/auth/signup
* POST /api/auth/login

## Repositories

* GET /api/repos
* POST /api/repos
* PUT /api/repos/:id
* DELETE /api/repos/:id

## Files

* POST /api/files/upload
* GET /api/files/:id
* PUT /api/files/:id
* DELETE /api/files/:id

## Commits

* POST /api/commits
* GET /api/commits/:repoId

## Version History

* GET /api/history/:fileId
* POST /api/restore/:versionId

## Comments

* POST /api/comments
* GET /api/comments/:fileId

---

# Frontend Compatibility

This backend is designed to work with the React frontend running on:

```bash
http://localhost:5173
```

CORS has been configured accordingly.

---

# Educational Purpose

This project is an educational database-driven version control system inspired by GitHub and Visual Studio Code concepts.

The focus is on:

* SQL relationships
* database normalization
* commit tracking
* version history management
* backend API architecture
* collaborative software concepts
