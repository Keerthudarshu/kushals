# replit.md

## Overview

This is a full-stack e-commerce jewelry store application built with React and Express. The application features a modern jewelry shopping experience with product browsing, cart management, user authentication, and order processing. It's designed as a single-page application with a REST API backend, focusing on elegant UI design and smooth user interactions for browsing and purchasing jewelry items.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite for build tooling
- **Routing**: Wouter for client-side navigation
- **State Management**: TanStack Query for server state management and caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Form Handling**: React Hook Form with Zod validation
- **Authentication**: Simple client-side state management without tokens

### Backend Architecture
- **Runtime**: Node.js with Express.js REST API
- **Language**: TypeScript with ES modules
- **Data Layer**: Abstracted storage interface supporting both in-memory and database implementations
- **Password Security**: Bcrypt for hashing user passwords
- **API Design**: RESTful endpoints for products, cart, wishlist, orders, and authentication

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Relational design with users, products, cart_items, wishlist_items, and orders tables
- **Database**: Configured for PostgreSQL with Neon serverless driver
- **Migrations**: Drizzle Kit for schema management

### Authentication & Security
- **Strategy**: Simple email/password authentication without JWT tokens
- **Password Hashing**: Bcrypt with salt rounds for secure password storage
- **User Sessions**: Stateless authentication relying on client-side user state
- **Validation**: Zod schemas for request/response validation

### Application Structure
- **Monorepo Layout**: Separated client, server, and shared code
- **Shared Types**: Common schemas and types shared between frontend and backend
- **Development**: Vite dev server with Express API proxy
- **Build**: Separate builds for client (Vite) and server (esbuild)

### Key Features Implementation
- **Product Catalog**: Full product browsing with categories, collections, and search
- **Shopping Cart**: Persistent cart state with quantity management
- **Wishlist**: User favorites functionality
- **User Management**: Registration, login, and profile management
- **Order Processing**: Complete checkout flow with order history
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

### Development Considerations
- **Type Safety**: Full TypeScript coverage across client, server, and shared code
- **Code Sharing**: Schema definitions and types shared between frontend and backend
- **Development Experience**: Hot reloading for both client and server during development
- **Error Handling**: Comprehensive error boundaries and API error handling

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React, React DOM, React Router (Wouter)
- **Build Tools**: Vite for frontend bundling, esbuild for server bundling
- **TypeScript**: Full TypeScript support across the application

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS for utility-first styling
- **Design System**: Shadcn/ui for pre-built component patterns
- **Icons**: Lucide React for consistent iconography

### Backend Infrastructure
- **Web Framework**: Express.js for HTTP server and routing
- **Database**: PostgreSQL with Neon serverless driver (@neondatabase/serverless)
- **ORM**: Drizzle ORM for type-safe database operations
- **Security**: Bcrypt for password hashing

### State Management and Data Fetching
- **Server State**: TanStack Query for API calls and caching
- **Form Management**: React Hook Form for form state and validation
- **Validation**: Zod for runtime type checking and schema validation

### Development and Deployment
- **Development**: Replit-specific plugins for development environment
- **Session Storage**: Connect-pg-simple for PostgreSQL session storage (configured but not actively used)
- **Environment**: Support for both development and production builds