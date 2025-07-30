# CarMarket - Full-Stack Car Marketplace Application

## Overview

CarMarket is a modern full-stack web application for buying and selling cars. Built with React, Express.js, and PostgreSQL, it provides a complete marketplace experience with a responsive design and real-time data management.

## User Preferences

Preferred communication style: Simple, everyday language.
Colors: FF6107 (orange) for buttons, 0047FF (blue) for details, white background
Font: Inter
UI Framework: React with existing stack (not Next.js as originally requested - user confirmed current implementation looks good)

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Middleware**: Custom logging and error handling
- **Development**: Hot reload with Vite integration

### Database Architecture
- **Database**: PostgreSQL with Neon serverless connection
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations
- **Connection**: Pool-based connections for scalability

## Key Components

### Data Models
- **Users**: Basic user authentication system with username/password
- **Cars**: Comprehensive car listings with make, model, year, price, mileage, transmission, images, status, and features

### Frontend Components
- **Layout Components**: Header with navigation, Hero section, Footer
- **Car Components**: CarCard for displaying individual listings
- **UI Components**: Complete shadcn/ui component library (buttons, forms, dialogs, etc.)
- **Pages**: Home page with featured cars, 404 error page

### Backend Services
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **API Routes**: CRUD operations for cars (GET, POST, PATCH, DELETE)
- **Validation**: Zod schema validation for request/response data

## Data Flow

1. **Client Requests**: React components use TanStack Query to fetch data
2. **API Layer**: Express routes handle HTTP requests with validation
3. **Storage Layer**: Abstracted storage interface manages data persistence
4. **Database**: PostgreSQL stores persistent data (schema defined, ready for implementation)
5. **Response**: JSON data flows back through the same chain

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL connection for production
- **drizzle-orm**: Type-safe ORM and query builder
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Headless UI components
- **tailwindcss**: Utility-first CSS framework
- **wouter**: Lightweight React router

### Development Tools
- **vite**: Build tool and dev server
- **typescript**: Type checking and compilation
- **drizzle-kit**: Database migration tool
- **@replit/vite-plugin-***: Replit-specific development tools

## Deployment Strategy

### Development
- **Local Development**: Vite dev server with hot reload
- **Database**: In-memory storage for quick iteration
- **Environment**: NODE_ENV=development with debug logging

### Production
- **Build Process**: 
  1. Vite builds optimized client bundle
  2. esbuild bundles server code for Node.js
  3. Static assets served from dist/public
- **Database**: PostgreSQL via DATABASE_URL environment variable
- **Server**: Express serves both API and static files
- **Environment**: NODE_ENV=production with error handling

### Architecture Decisions

**Problem**: Need for rapid development with type safety
**Solution**: TypeScript + Drizzle ORM + React Query
**Rationale**: Provides end-to-end type safety while maintaining developer productivity

**Problem**: UI consistency and accessibility
**Solution**: Radix UI + shadcn/ui + Tailwind CSS
**Rationale**: Combines accessible headless components with a consistent design system

**Problem**: Database abstraction for development
**Solution**: Storage interface with multiple implementations
**Rationale**: Allows in-memory development while maintaining production PostgreSQL compatibility

**Problem**: Full-stack development complexity
**Solution**: Monorepo with shared types and schemas
**Rationale**: Ensures type consistency between client and server while keeping codebase manageable