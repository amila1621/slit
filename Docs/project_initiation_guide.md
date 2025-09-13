# Connect Website - Project Initiation Guide

## Overview

This guide outlines the step-by-step process to initiate the development of Connect's website based on the comprehensive strategy and architecture documentation. The project follows a phased approach to ensure systematic development and early delivery of core functionality.

---

## Prerequisites

Before starting development, ensure you have:
- Node.js 18+ installed
- Git configured
- Code editor (VS Code recommended)
- Basic understanding of Next.js, TypeScript, and React

---

## Phase 1: Foundation Setup (Week 1-2)

### 1. Initialize Next.js Project

```bash
# Create Next.js project with TypeScript and required features
npx create-next-app@latest connect-website --typescript --tailwind --eslint --app --src-dir

# Navigate to project directory
cd connect-website
```

### 2. Install Core Dependencies

```bash
# Database and ORM
npm install @prisma/client prisma

# Authentication
npm install next-auth @auth/prisma-adapter

# State Management and Data Fetching
npm install @tanstack/react-query zustand

# Form Handling and Validation
npm install react-hook-form @hookform/resolvers zod

# UI Components
npm install @radix-ui/react-slot @radix-ui/react-select @radix-ui/react-dialog
npm install @radix-ui/react-dropdown-menu @radix-ui/react-toast
npm install lucide-react framer-motion

# Utilities
npm install clsx tailwind-merge

# Development Dependencies
npm install -D @types/bcryptjs bcryptjs
npm install -D @types/node
```

### 3. Project Structure Setup

```bash
# Create required directories
mkdir -p src/components/{ui,forms,layout,content,admin}
mkdir -p src/lib
mkdir -p src/hooks
mkdir -p src/types
mkdir -p public/{images,icons,documents}
mkdir -p prisma
```

### 4. Environment Configuration

Create `.env.local` file:

```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication
NEXTAUTH_SECRET="your-development-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Development flags
NODE_ENV="development"
```

### 5. Initialize Database

```bash
# Initialize Prisma with SQLite for development
npx prisma init --datasource-provider sqlite
```

---

## Phase 2: Core Structure (Week 2-3)

### 6. Multi-language Routing Setup

Create the following directory structure:
```
src/app/
├── [lang]/
│   ├── layout.tsx          # Localized layout
│   ├── page.tsx           # Homepage
│   ├── palvelut/          # Services
│   ├── metodimme/         # Our Method
│   ├── tarinat/           # Success Stories
│   ├── tietoa/            # About Us
│   └── yhteystiedot/      # Contact
├── admin/
│   ├── layout.tsx         # Admin layout
│   ├── page.tsx          # Dashboard
│   ├── kirjaudu/         # Login
│   └── sisalto/          # Content management
└── api/
    ├── auth/             # NextAuth routes
    ├── content/          # Content CRUD
    └── contact/          # Contact forms
```

### 7. Database Schema Implementation

Copy the Prisma schema from the architecture document and run:

```bash
# Generate Prisma client
npx prisma generate

# Create and apply initial migration
npx prisma migrate dev --name init

# Open Prisma Studio to verify schema
npx prisma studio
```

### 8. Authentication System

Set up NextAuth.js configuration in `src/lib/auth.ts` following the architecture specifications.

### 9. Basic UI Components

Create core UI components using Shadcn/ui patterns:
- Button, Input, Select, Dialog, Toast
- Layout components (Header, Footer, Navigation)
- Loading states and error boundaries

---

## Phase 3: Content Management (Week 3-4)

### 10. Admin Panel Development

**Dashboard Components:**
- Statistics cards
- Recent activity feed
- Quick action buttons

**Content Management:**
- Content list/grid view
- Content editor with rich text
- Media library interface
- User management

### 11. API Layer Development

**Content API Routes:**
```
/api/content/[type]/[slug] - GET content by type and slug
/api/admin/content - CRUD operations
/api/admin/media - File upload and management
/api/contact - Contact form submissions
```

### 12. Public Pages Implementation

**Homepage Components:**
- Hero section with value proposition
- Service previews
- Success story highlights
- Contact CTA section

**Service Pages:**
- Package comparison table
- Detailed service descriptions
- Pricing information
- Consultation booking

---

## Phase 4: Integration & Polish (Week 4-5)

### 13. Content Integration

- Connect CMS to public pages
- Implement content caching
- Add multi-language content support
- SEO optimization

### 14. Form Functionality

- Contact form with validation
- Consultation booking system
- Email integration (Resend/SendGrid)
- Lead tracking

### 15. Performance Optimization

- Image optimization
- Code splitting
- Caching strategies
- Performance monitoring setup

---

## Phase 5: Testing & Deployment (Week 5-6)

### 16. Testing Implementation

```bash
# Install testing dependencies
npm install -D jest @testing-library/react @testing-library/jest-dom
npm install -D @playwright/test
```

**Test Coverage:**
- Unit tests for components
- API route testing
- E2E user flows
- Performance testing

### 17. Deployment Preparation

**Production Environment:**
- Migrate to PostgreSQL (Supabase/Railway)
- Configure production environment variables
- Set up CI/CD pipeline
- Domain and SSL setup

**Vercel Deployment:**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel --prod
```

---

## Development Workflow

### Daily Development Process

1. **Start Development Server:**
   ```bash
   npm run dev
   ```

2. **Database Management:**
   ```bash
   npx prisma studio          # View/edit data
   npx prisma db push         # Push schema changes
   npx prisma generate        # Regenerate client
   ```

3. **Code Quality:**
   ```bash
   npm run lint               # Check code style
   npm run type-check         # TypeScript validation
   npm run test               # Run tests
   ```

### Git Workflow

```bash
# Feature branch workflow
git checkout -b feature/homepage-hero
git add .
git commit -m "feat: implement homepage hero section"
git push origin feature/homepage-hero
```

---

## Key Configuration Files

### 1. `tailwind.config.js`
Configure design system colors, fonts, and spacing based on brand guidelines.

### 2. `next.config.js`
Set up internationalization, image optimization, and performance settings.

### 3. `tsconfig.json`
Configure TypeScript paths and strict settings.

### 4. `package.json` Scripts
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts",
    "test": "jest",
    "e2e": "playwright test"
  }
}
```

---

## Success Criteria for Each Phase

### Phase 1 (Foundation)
- ✅ Next.js project initialized with TypeScript
- ✅ All dependencies installed and configured
- ✅ Basic project structure created
- ✅ Development environment running

### Phase 2 (Core Structure)
- ✅ Multi-language routing implemented
- ✅ Database schema deployed
- ✅ Authentication system working
- ✅ Admin panel accessible

### Phase 3 (Content Management)
- ✅ Content CRUD operations functional
- ✅ Media upload and management working
- ✅ Public pages displaying content
- ✅ Basic styling and responsive design

### Phase 4 (Integration)
- ✅ All pages content-driven
- ✅ Forms submitting successfully
- ✅ Email notifications working
- ✅ Performance optimized

### Phase 5 (Deployment)
- ✅ Tests passing
- ✅ Production environment configured
- ✅ Website deployed and accessible
- ✅ Analytics and monitoring active

---

## Next Steps After Initial Setup

1. **Start with Phase 1** - Foundation setup
2. **Create initial commit** and repository
3. **Set up project board** for task tracking
4. **Begin iterative development** following the phase structure
5. **Regular testing** and feedback collection
6. **Documentation updates** as development progresses

---

## Support and Resources

- **Documentation**: Refer to strategy and architecture documents
- **Framework Docs**: [Next.js](https://nextjs.org/docs), [Prisma](https://prisma.io/docs)
- **UI Components**: [Shadcn/ui](https://ui.shadcn.com/), [Radix UI](https://radix-ui.com/)
- **Deployment**: [Vercel](https://vercel.com/docs), [Railway](https://docs.railway.app/)

---

*This guide provides a structured approach to building Connect's website while maintaining flexibility for adjustments during development. Each phase builds upon the previous one, ensuring steady progress toward a fully functional website.*

**Document Version:** 1.0  
**Last Updated:** September 2025  
**Status:** Project Initiation Guide