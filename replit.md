# Modern Paper ERP System

## Overview

Modern Paper ERP is a comprehensive manufacturing management system designed for paper manufacturing operations. The application manages the complete production lifecycle including product catalog, raw materials inventory, customer and supplier relationships, sales and purchase orders, production batching, and quality control testing. Built as a full-stack web application, it provides real-time visibility into manufacturing operations with a focus on data clarity and operational efficiency.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router providing declarative route definitions without complex configuration overhead.

**UI Component System**: Radix UI primitives wrapped with custom styling through shadcn/ui components. This provides accessible, unstyled components that are then customized with:
- Tailwind CSS for utility-first styling
- CSS variables for theming (light/dark mode support)
- Class Variance Authority (CVA) for component variant management

**Design System**: Linear/Notion-inspired productivity patterns with:
- Fixed sidebar navigation (16rem width)
- Information-dense layouts optimized for data tables
- Monospace fonts for numerical data display
- Consistent spacing using Tailwind's spacing scale
- Custom color system with HSL values for theming flexibility

**State Management**: 
- TanStack Query (React Query) for server state management, data fetching, and caching
- React Hook Form with Zod for form state and validation
- Local component state with React hooks for UI interactions

**Data Validation**: Zod schemas derived from Drizzle ORM table definitions using `drizzle-zod`, ensuring type safety from database to frontend forms.

### Backend Architecture

**Runtime**: Node.js with TypeScript using ES modules.

**Web Framework**: Express.js configured with:
- JSON body parsing with raw body preservation for webhooks
- URL-encoded form data support
- Custom logging middleware tracking request duration and API endpoints
- Separate development and production entry points

**Development Server**: Vite middleware integration in development mode providing:
- Hot Module Replacement (HMR)
- Server-side rendering of index.html template
- Dynamic import resolution
- Replit-specific development tools (error overlay, cartographer, dev banner)

**Production Server**: Static file serving from pre-built distribution directory with SPA fallback routing.

**API Design**: RESTful endpoints organized by domain:
- `/api/dashboard/*` - Dashboard statistics and KPIs
- `/api/products/*` - Product catalog CRUD operations
- `/api/raw-materials/*` - Raw materials inventory management
- `/api/customers/*` - Customer relationship management
- `/api/suppliers/*` - Supplier management
- `/api/sales-orders/*` - Sales order processing
- `/api/purchase-orders/*` - Purchase order management
- `/api/production/*` - Production batch tracking
- `/api/quality/*` - Quality control testing

**Data Layer**: In-memory storage implementation (server/storage.ts) providing interface-based abstraction. This allows future migration to database persistence without changing business logic. Current implementation uses in-memory arrays with UUID generation for record IDs.

### Database Schema Design

**ORM**: Drizzle ORM with PostgreSQL dialect providing:
- Type-safe query building
- Schema-first design with TypeScript inference
- Migration generation from schema definitions
- Zod schema generation for validation

**Core Tables**:
- `products` - Finished goods catalog with specifications (GSM, ply count, dimensions)
- `raw_materials` - Raw materials inventory with stock tracking
- `inventory` - Finished goods stock levels by location
- `customers` - Customer contact and business information
- `suppliers` - Supplier relationships with rating system
- `sales_orders` & `sales_order_items` - Sales order management with line items
- `purchase_orders` & `purchase_order_items` - Purchase order tracking
- `production_batches` - Manufacturing batch scheduling and tracking
- `quality_tests` - Quality control test results

**Design Patterns**:
- UUID primary keys using `gen_random_uuid()`
- Separate header/line item tables for orders
- Decimal types for financial and measurement precision
- Timestamp tracking with `defaultNow()` for audit trails
- Enum-like text fields for status tracking
- Foreign key relationships for data integrity

### External Dependencies

**Database**: Neon PostgreSQL serverless database accessed via `@neondatabase/serverless` driver. Configuration managed through `DATABASE_URL` environment variable with connection pooling built into the driver.

**UI Component Library**: 
- Radix UI primitives (@radix-ui/*) for accessible component foundations
- Lucide React for iconography
- Embla Carousel for carousel components
- cmdk for command palette interfaces

**Form Management**:
- React Hook Form for form state management
- @hookform/resolvers for validation integration
- Zod for runtime type validation

**Data Fetching**: TanStack Query v5 providing declarative data fetching, caching, synchronization, and background updates with configurable stale time and refetch behavior.

**Styling**:
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer for CSS processing
- class-variance-authority for component variant styling
- clsx and tailwind-merge for conditional class composition

**Date Handling**: date-fns for date manipulation and formatting with tree-shakeable imports.

**Session Management**: connect-pg-simple for PostgreSQL-backed session storage (configured but session implementation not yet active).

**Build Tools**:
- Vite for frontend bundling and development server
- esbuild for backend bundling in production
- TypeScript compiler for type checking
- Drizzle Kit for database migrations

**Development Tools** (Replit-specific):
- @replit/vite-plugin-runtime-error-modal for error overlays
- @replit/vite-plugin-cartographer for code navigation
- @replit/vite-plugin-dev-banner for development mode indicators