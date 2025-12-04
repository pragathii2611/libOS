# LibraryOS - Full Stack Library Management System

A production-ready full-stack application for managing library inventory, authors, and user loans. Built with a focus on scalability, clean architecture, and modern UX.

## Features

### Core Functionality
- **Authentication:** Secure JWT-based login and registration.
- **Book Management:** Create, Read, Update, Delete (CRUD) books.
- **Borrowing Flow:** Real-time check-in/check-out logic with validation.
- **Search:** Instant, debounced search filtering for books.

### Enhancements
- **Modern UI/UX:** Responsive design using **Tailwind CSS**, featuring glassmorphism, loading skeletons, and modal forms.
- **Interactive Feedback:** Replaced browser alerts with professional **Toast Notifications**.
- **API Documentation:** Auto-generated **Swagger/OpenAPI** docs available at `/api`.
- **Unit Testing:** Jest unit tests implemented for critical Backend Services.
- **Database Seeding:** One-command setup to populate the app with demo data.
- **Docker Support:** Containerized backend for easy deployment.

---

## Tech Stack

### Backend
- **Framework:** NestJS (TypeScript)
- **Database:** SQLite (Dev) / Postgres (Prod ready)
- **ORM:** Prisma
- **Auth:** Passport.js + JWT Strategy
- **Docs:** Swagger UI
- **Testing:** Jest

### Frontend
- **Framework:** React (Vite) + TypeScript
- **Styling:** Tailwind CSS
- **State/Network:** Axios + React Hooks
- **Components:** Lucide React (Icons), React Hot Toast (Notifications)

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- NPM

### 1. Backend Setup
The backend runs on port `3000`.

```bash
cd backend

# Install dependencies
npm install

# Setup Database & Schema
npx prisma migrate dev --name init

# Seed Data (Creates Admin User & Books)
npx ts-node prisma/seed.ts

# Start Server
npm run start:dev

### 1. Frontend Setup

cd frontend

# Install dependencies
npm install

# Start Client
npm run dev

### Running test

cd backend
npm run test