# ExpenseTracker Pro

## Overview

ExpenseTracker Pro is a full-stack expense tracking application built with a modern tech stack. The application allows users to manage their personal expenses through an intuitive web interface with features like expense creation, categorization, viewing, and analytics. It provides dashboard insights with spending charts and statistics to help users understand their spending patterns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built as a Single Page Application (SPA) using React with TypeScript. The architecture follows a component-based design with:

- **UI Framework**: React with TypeScript for type safety and better developer experience
- **Styling**: Tailwind CSS with a custom design system using CSS variables for theming (light/dark mode support)
- **Component Library**: Shadcn/ui components built on top of Radix UI primitives, providing accessible and customizable UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management, caching, and synchronization
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Data Visualization**: Recharts for expense analytics and spending charts

The frontend follows a modular structure with separate directories for pages, components (dashboard, expenses, layout, UI), hooks, and utilities. The component architecture emphasizes reusability and maintainability.

### Backend Architecture
The server-side implements a RESTful API using Express.js with TypeScript:

- **Framework**: Express.js with TypeScript for type safety
- **API Design**: RESTful endpoints following conventional HTTP methods and status codes
- **Data Storage**: Currently uses in-memory storage (MemStorage class) with a well-defined interface (IStorage) that allows easy migration to persistent storage
- **Validation**: Zod schemas for request/response validation shared between client and server
- **Error Handling**: Centralized error handling with proper HTTP status codes and error messages

The backend architecture is designed with a clear separation of concerns, making it easy to swap storage implementations or add new features.

### Data Storage Solutions
The application currently uses an in-memory storage solution for development purposes:

- **Current Implementation**: MemStorage class that implements the IStorage interface
- **Database Ready**: Drizzle ORM configuration is set up for PostgreSQL migration
- **Schema Definition**: Well-defined database schema using Drizzle with proper data types and constraints
- **Migration Support**: Drizzle-kit configured for database migrations when moving to persistent storage

The storage layer is abstracted through interfaces, making it straightforward to migrate from memory storage to PostgreSQL without changing business logic.

### Authentication and Authorization
Currently, the application does not implement authentication or authorization mechanisms. The system is designed as a single-user expense tracker. Future enhancements could include:

- User authentication system
- Session management
- Role-based access control
- Multi-tenant support

### Build and Development Setup
The project uses a modern development stack:

- **Build Tool**: Vite for fast development and optimized production builds
- **Development Server**: Custom Express server with Vite integration for hot module replacement
- **Package Management**: npm with lockfile for consistent dependencies
- **TypeScript Configuration**: Strict TypeScript settings with path mapping for clean imports
- **Code Organization**: Monorepo structure with shared schemas and types between client and server

The development setup supports hot reload, fast builds, and excellent developer experience with TypeScript support throughout the stack.

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **express**: Web application framework for Node.js
- **react**: UI library for building user interfaces
- **@tanstack/react-query**: Data fetching and state management library

### UI and Styling Dependencies
- **tailwindcss**: Utility-first CSS framework
- **@radix-ui/***: Collection of low-level UI primitives (accordion, dialog, select, etc.)
- **lucide-react**: Icon library for React applications
- **recharts**: Charting library for data visualization
- **wouter**: Minimalist routing library for React

### Development and Build Tools
- **vite**: Frontend build tool and development server
- **typescript**: Static type checking for JavaScript
- **tsx**: TypeScript execution environment for Node.js
- **esbuild**: Fast JavaScript bundler for production builds

### Form and Validation Libraries
- **react-hook-form**: Form library with minimal re-renders
- **@hookform/resolvers**: Resolvers for various validation libraries
- **zod**: TypeScript-first schema declaration and validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

### Utility Libraries
- **clsx**: Utility for constructing className strings
- **class-variance-authority**: Utility for creating variant-based component APIs
- **date-fns**: Date utility library
- **nanoid**: URL-safe unique string ID generator

The application is designed to be easily deployable and scalable, with minimal external service dependencies in its current form.