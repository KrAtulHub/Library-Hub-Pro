# Library Hub Pro

A comprehensive library management system built with modern web technologies, providing efficient book cataloging, inventory tracking, and user management capabilities.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (React 19)                  │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │   Components │  │    Routes    │  │   UI Library    │  │
│  │  (Radix UI)  │  │  (TanStack)   │  │  (Tailwind CSS) │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              STATE MANAGEMENT LAYER                          │
│  ┌──────────────────┐  ┌──────────────────────────────┐    │
│  │  Zustand (Local) │  │  TanStack Query (Server)     │    │
│  └──────────────────┘  └──────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                 SERVER LAYER (TanStack Start)               │
│            ┌──────────────────────────────┐                 │
│            │   Cloudflare Workers (Edge)  │                 │
│            └──────────────────────────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React + TypeScript | 19.2.0 |
| Build | Vite | Latest |
| Routing | TanStack Router | 1.168.25 |
| State | Zustand + React Query | 5.0.13 + 5.83.0 |
| UI | Radix UI + Tailwind | Latest |
| Forms | React Hook Form + Zod | 7.71.2 + 3.24.2 |
| Server | TanStack Start | 1.167.50 |
| Deployment | Cloudflare Workers | 1.25.5 |

## Quick Start

### Prerequisites
- Node.js v18.0.0+
- npm/yarn package manager

### Setup
```bash
npm install          # Install dependencies
npm run dev          # Start development server → http://localhost:5173
```

## Project Structure

```
src/
├── components/       # Reusable UI components (Radix-based)
├── routes/          # Page components and route definitions
├── hooks/           # Custom React hooks & business logic
├── lib/             # Utilities, helpers, and type definitions
├── router.tsx       # TanStack Router configuration
├── server.ts        # Server configuration (TanStack Start)
├── start.tsx        # Application entry point
└── styles.css       # Global styling (Tailwind CSS)
```

## Core Features

- **Book Management**: CRUD operations for library inventory
- **User Management**: Role-based access control and member management
- **Borrowing System**: Real-time checkout/return tracking with notifications
- **Dashboard**: Analytics and reporting with charts (Recharts)
- **Responsive Design**: Mobile-first UI with Tailwind CSS
- **Form Validation**: Type-safe forms with React Hook Form + Zod
- **Real-time Updates**: Optimistic updates via React Query

## Build & Deployment

### Development
```bash
npm run dev          # Start dev server with hot module replacement
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
```

### Production
```bash
npm run build        # Production build (optimized)
npm run build:dev    # Development build
npm run preview      # Local preview of production build
```

## Configuration

### Environment Variables
Create `.env` from `.env.example`:
```bash
cp .env.example .env
```

Key variables:
- `VITE_API_URL` - Backend API endpoint
- `VITE_API_TIMEOUT` - Request timeout in ms
- `PORT` - Development server port (default: 5173)

### Code Quality
- **ESLint**: TypeScript linting with React Hooks support
- **Prettier**: Automatic code formatting
- **TypeScript**: Full type safety

## Performance Optimizations

- **Code Splitting**: Automatic route-based code splitting via Vite
- **Tree Shaking**: Unused code removal in production builds
- **Lazy Loading**: Components loaded on-demand
- **Caching**: Optimized package caching strategy

## Deployment

Supports multiple hosting platforms:
- **Cloudflare Workers** (Serverless edge computing)
- **Vercel** (Serverless functions)
- **Docker** (Containerized deployment)
- **Self-hosted** (Any Node.js compatible server)
