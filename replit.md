# MasAutos - Full-Stack Car Marketplace Application

## Overview

MasAutos is a modern full-stack web application designed for buying and selling cars, exclusively targeting the Costa Rican market. It provides a complete marketplace experience with a responsive design and real-time data management. The project aims to offer a seamless platform for individuals and agencies to list and browse vehicles, fostering a robust online car trading ecosystem in Costa Rica.

## User Preferences

Preferred communication style: Simple, everyday language.
Colors: FF6107 (orange) for buttons, 0047FF (blue) for details, white background
Font: Inter
UI Framework: React with existing stack (not Next.js as originally requested - user confirmed current implementation looks good)
Target Market: Costa Rica exclusively - forms and location fields customized for Costa Rican geography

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

### UI/UX Decisions
- Consistent branding with MasAutos logo.
- Multi-step listing creation process with progress indicators and validation.
- Comprehensive translation system with 100% coverage in professional Costa Rican Spanish.

### Technical Implementations
- End-to-end type safety achieved with TypeScript, Drizzle ORM, and React Query.
- Accessible UI components via Radix UI, combined with shadcn/ui and Tailwind CSS for a consistent design system.
- Abstracted storage interface for flexible data persistence (Supabase PostgreSQL with in-memory fallback for development).
- Monorepo structure with shared types and schemas for client-server consistency.
- Robust image upload system with compression, validation, and data URL fallback.
- Supabase Auth integration for secure user authentication and management.
- Comprehensive SEO implementation with react-helmet-async, structured data (JSON-LD), SEO-friendly URLs, robots.txt, and dynamic sitemap generation (completed August 2025).
- Car brand logo integration using @cardog-icons/react library with logos displayed in Hero search filters, Buy page filters, and Browse by Manufacturer grid section (completed August 2025).
- Enhanced Buy page filters with manual application system, currency toggle for price range, number formatting, and reordered layout for improved user experience (completed August 2025).
- Guest like functionality with localStorage persistence, beforeunload warnings, and automatic sync on user authentication (completed August 2025).
- WelcomePage component with conditional display - appears only for signups/signins triggered through the car "like" flow, providing "Keep Browsing" and "Go to Dashboard" options with proper return URL handling (completed August 2025).
- Comprehensive Hero search box enhancements with dynamic Make/Model dropdowns (125+ brands), formatted price/mileage inputs with thousand separators, year dropdown (2025-1960), and integrated car brand logos (completed August 2025).
- Car details page comprehensive improvements including functional lightbox gallery with keyboard navigation, gallery height alignment, contact box vertical alignment, seller logo placeholders, professional black icons for "Información General", and orange-styled checkmarks for "Características" section (completed August 2025).

### Feature Specifications
- **User Management**: Complete authentication system with email/password, roles (individual/agency), personal info.
- **Agency Profiles**: Business profiles for dealers with Costa Rica specific location fields and WhatsApp contact.
- **Car Listings**: Comprehensive car listings including make, model, year, price, mileage, transmission, images, status, features, and owner association, with enhanced fields like plate number, engine size, and colors.
- **Dashboard**: Full CRUD operations for car listings, analytics, and profile management for users and agencies.
- **Internationalization**: Full localization for Costa Rican Spanish.
- **SEO Optimization**: Modern SEO practices with meta tags, structured data, SEO-friendly URLs, robots.txt, and dynamic sitemap for improved search engine visibility.
- **Likes System**: Guest users can like cars with localStorage persistence and beforeunload warnings. Authenticated users have database persistence with automatic sync from guest likes on login.

## External Dependencies

- **@neondatabase/serverless**: PostgreSQL connection for production.
- **drizzle-orm**: Type-safe ORM and query builder.
- **@tanstack/react-query**: Server state management.
- **@radix-ui/***: Headless UI components.
- **tailwindcss**: Utility-first CSS framework.
- **wouter**: Lightweight React router.
- **Supabase**: PostgreSQL database and authentication services.
- **vite**: Build tool and dev server.
- **typescript**: Type checking and compilation.
- **drizzle-kit**: Database migration tool.
- **@cardog-icons/react**: Official car brand logos library for visual brand recognition.