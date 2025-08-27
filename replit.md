# Dynamic QR Generator

## Overview

A full-stack web application that generates secure, updatable QR codes without requiring user registration. Users can create QR codes that redirect to any URL and later update the target URL using a security phrase. The application features a clean, responsive interface built with React and shadcn/ui components, backed by an Express.js server with PostgreSQL database storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: React Query (@tanstack/react-query) for server state
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture  
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for QR code operations
- **Request Handling**: JSON body parsing with URL-encoded form support
- **Development**: Hot reload with Vite middleware integration

### Data Storage
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema updates
- **Storage Interface**: Abstract storage layer with memory-based fallback

### Authentication and Security
- **Security Model**: Phrase-based authentication instead of user accounts
- **QR Code Protection**: Each QR code has a unique security phrase for updates
- **ID Generation**: Short, URL-friendly identifiers for QR codes
- **No Registration**: Stateless security model without user management

### Core Features
- **QR Code Generation**: Server-side QR code image creation using the `qrcode` library
- **Dynamic URLs**: QR codes redirect to updatable target URLs
- **Update Mechanism**: Secure URL updates using security phrases
- **Responsive Design**: Mobile-first UI with adaptive layouts
- **Toast Notifications**: User feedback for actions and errors

### Data Models
```typescript
// QR Code entity
{
  id: string (primary key)
  targetUrl: string (redirect destination)
  securityPhrase: string (update authorization)
}

// User entity (placeholder for future features)
{
  id: string (primary key)
  username: string (unique)
  password: string
}
```

### API Endpoints
- `POST /api/create` - Generate new QR code with security phrase
- `POST /api/update/:id` - Update QR code target URL with security phrase verification
- `GET /r/:id` - QR code redirect endpoint (planned)

### Development Tooling
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Path Aliases**: Organized imports with @ prefixes for cleaner code structure
- **Development Server**: Integrated Vite dev server with Express API routes