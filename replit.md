# MasAutos - Full-Stack Car Marketplace Application

## Overview

MasAutos is a modern full-stack web application for buying and selling cars. Built with React, Express.js, and PostgreSQL, it provides a complete marketplace experience with a responsive design and real-time data management.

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

## Key Components

### Data Models
- **Users**: Complete authentication system with email/password, roles (individual/agency), personal info
- **Agencies**: Business profiles for dealers with Costa Rica location fields (Provincia/Cantón), WhatsApp contact, trial billing
- **Cars**: Comprehensive car listings with make, model, year, price, mileage, transmission, images, status, features, and owner association

### Frontend Components
- **Layout Components**: Header with authentication state, Hero section, Footer
- **Authentication Pages**: Login, Signup with role selection (individual vs agency), Dashboard
- **Car Components**: CarCard for displaying individual listings
- **UI Components**: Complete shadcn/ui component library (buttons, forms, dialogs, dropdowns, etc.)
- **Pages**: Home, Login, Signup, Dashboard, 404 error page

### Backend Services
- **Authentication**: Login/signup with bcrypt password hashing, role-based access
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **API Routes**: 
  - Authentication: POST /api/auth/login, /api/auth/signup, GET /api/auth/profile/:userId
  - Cars: CRUD operations (GET, POST, PATCH, DELETE)
- **Validation**: Zod schema validation for all request/response data

## Data Flow

1. **Authentication**: Users sign up/login through forms with role selection (individual/agency)
2. **Client Requests**: React components use TanStack Query and fetch for API calls
3. **API Layer**: Express routes handle HTTP requests with Zod validation and bcrypt authentication
4. **Storage Layer**: In-memory storage with user sessions managed via localStorage
5. **Database**: Supabase PostgreSQL (schema ready, using in-memory for development)
6. **Response**: JSON data flows back with user profiles and agency details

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
**Solution**: Storage interface with multiple implementations (DatabaseStorage + MemStorage fallback)
**Rationale**: Allows seamless switching between Supabase and in-memory storage based on connection availability

**Problem**: Full-stack development complexity
**Solution**: Monorepo with shared types and schemas
**Rationale**: Ensures type consistency between client and server while keeping codebase manageable

## Recent Changes (July 31, 2025)

### Seller Type Display Bug Fix (COMPLETED - July 31, 2025)
- **Fixed**: Critical seller display issue where agency users incorrectly showed as "Individual Seller" in car details
- **Root Cause**: Conditional logic in car-details.tsx was checking agency data existence instead of user.role
- **Solution**: Updated logic to properly check user.role === 'agency' vs 'individual' for accurate seller type display
- **Result**: Agency sellers now correctly display as "Car Agency" with proper agency information and badge
- **Status**: All seller types now display correctly with appropriate translations and branding

### Multi-Step Listing Creation (COMPLETED)
- **Added**: Complete 4-step listing creation process with progress indicator
- **Added**: Step navigation with clickable progress circles and completion indicators
- **Added**: Step validation to ensure required fields are completed before advancing
- **Added**: Review & Publish step with comprehensive listing summary
- **Added**: Smooth user experience with back/next navigation and step completion tracking
- **Added**: Expandable features section in review step - click "(+X more)" to show all features
- **Fixed**: "Publish Listing" button validation and data type conversion issues
- **Fixed**: Changed "Pricing" label to "Price" in review step
- **Status**: Complete intuitive step-by-step car listing creation with working publish functionality

### Image Upload System Resolution (COMPLETED)
- **Fixed**: Critical image display issue - listings now show actual uploaded images instead of placeholder images
- **Fixed**: "Request entity too large" error by increasing server payload limits to 50MB
- **Added**: Automatic image compression (max 800px, 80% JPEG quality) to reduce data URL sizes
- **Added**: Proper memory management and object URL cleanup to prevent memory leaks
- **Status**: Image upload system fully operational with data URL fallback for development

### Database Storage Implementation
- **Fixed**: Car listings not persisting - implemented proper DatabaseStorage class
- **Added**: Automatic fallback from database to memory storage if connection fails
- **Status**: Successfully connected to Supabase database with postgres driver
- **Fixed**: Car creation now properly saves to Supabase database with user foreign key constraints

### Authentication System Migration (COMPLETED)
- **Migration**: Successfully migrated from custom authentication to Supabase Auth
- **Added**: Supabase client integration with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
- **Added**: AuthProvider context for centralized authentication state management
- **Updated**: Database schema to work with Supabase Auth user IDs (removed password field completely)
- **Fixed**: Database constraint issue - password column successfully removed from users table
- **Fixed**: Dashboard authentication redirect issue - updated to use Supabase Auth instead of localStorage
- **Fixed**: Signup flow timing - users now automatically logged in and redirected to dashboard after successful registration
- **Status**: Complete Supabase Auth integration with seamless signup-to-dashboard flow

### Listing Association and Post-Creation Flow (COMPLETED)
- **Fixed**: Critical listing-to-user association bug - cars now properly filtered by user_id in dashboard
- **Added**: User-specific car queries with /api/cars?userId parameter
- **Fixed**: Dashboard Active Listings count now shows real data instead of hardcoded 0
- **Added**: Post-creation success dialog with "Your listing is live!" message
- **Added**: Social media sharing options (Facebook, WhatsApp) for new listings
- **Added**: "Go to Listing" and "Go to Dashboard" navigation buttons
- **Fixed**: Database schema type compatibility issues (acceptsTrade field)
- **Status**: Users can now create listings and see them properly associated in their dashboard

### Dashboard Functionality Complete
- **Added**: Manage Inventory page with full CRUD operations for car listings
- **Added**: Analytics dashboard with performance metrics and trends
- **Added**: Edit Profile page for user and agency information management
- **Fixed**: Navigation routing for all dashboard buttons
- **Fixed**: Header/navbar visibility on add-car page

### Translation System Complete Overhaul (COMPLETED)
- **Fixed**: Comprehensive translation audit - eliminated all hardcoded English text throughout the application
- **Fixed**: Dashboard translations ("Active Listings", "This Month", "Recent Activity", "Manage your agency", etc.)
- **Fixed**: Home page translations ("Sort by", "Price: Low to High", "Load More Cars", etc.)
- **Fixed**: CarCard component translations ("Year:", "Mileage:", "Condition:", "View Details")
- **Fixed**: Header navigation translations ("Buy", "Sell", "Finance", "About", "Profile")
- **Fixed**: Hero section search form translations ("Any Make", "Any Model", "Max Price", etc.)
- **Fixed**: Error messages and loading states throughout the app
- **Added**: Complete Spanish translations using professional Costa Rican terminology
- **Added**: Condition status translations (excellent, good, fair, etc.)
- **Fixed**: Car details page feature translations - features now show "Frenos ABS" instead of "features.frenosabs"
- **Fixed**: Car details General Information section - all fields now display properly (mileage, condition, vehicle type)
- **Fixed**: Create listing form completely translated - all titles, labels, placeholders, and descriptions
- **Fixed**: Multi-step form navigation buttons and validation messages
- **Fixed**: Image upload section with proper translation coverage
- **Status**: Translation system now works flawlessly - 100% consistent language switching with no mixed English/Spanish

### Translation Development Guidelines (NEW - July 31, 2025)
- **Policy**: All new content must use translation keys instead of hardcoded text
- **Implementation**: Use t('key.name') pattern for all user-facing text
- **Consistency**: Maintain professional Costa Rican Spanish terminology
- **Coverage**: Apply translations to titles, labels, placeholders, error messages, and descriptions

### Logo and Branding Update (COMPLETED - July 31, 2025)
- **Replaced**: "CarMarket" text logo with MasAutos PNG logo throughout application
- **Updated**: Header, Footer, Login, Signup, and all brand references
- **Stored**: Logo locally in client/src/assets/masautos-logo.png and masautos-logo-white.png
- **Design Choice**: Footer uses white logo version for better contrast on dark background
- **Maintained**: Professional, consistent branding across all pages
- **Translated**: Brand-related text to reference "MasAutos" instead of "CarMarket"
- **Status**: Complete rebrand with proper logo integration and translation support

### Car Details Page Data Display (COMPLETED - July 31, 2025)
- **Fixed**: Missing mileage display - now shows formatted numbers with "km" units (e.g., "125,000 km")
- **Fixed**: Missing condition display - shows properly translated conditions (Excelente, Bueno, Como Nuevo, etc.)
- **Fixed**: Vehicle type error - corrected database field mapping from "vehicleType" to "type"
- **Fixed**: Feature translation system - comprehensive mapping function for all automotive features
- **Fixed**: "type.undefined" and similar translation key display issues with proper fallback handling
- **Added**: Proper space and punctuation handling for multi-word vehicle types and conditions
- **Status**: All General Information fields display correctly with proper Costa Rican Spanish translations

### Image Upload System (FIXED)
- **Fixed**: Car listings now display actual uploaded images instead of placeholder images
- **Added**: Data URL fallback system for development when Supabase Storage bucket is not available
- **Added**: Comprehensive image upload UI with progress indicators and validation
- **Added**: File validation (max 10 images, 2MB each, images only)
- **Added**: CarImage component for dynamic image display with proper fallback handling
- **Status**: Images are properly saved and displayed - works with Supabase Storage bucket or data URL fallback
- **Note**: For production with Supabase Storage, the "car-images" bucket must be created manually in Supabase dashboard