# CONNECT - Website Architecture Document

## Document Overview

This document outlines the complete technical architecture for Connect's website, built using Next.js for the frontend with a robust backend content management system. The architecture is designed to deliver exceptional performance, scalability, and maintainability while supporting Connect's growth from a Finnish startup to a Nordic digital agency leader.

---

## Technology Stack Overview

### Frontend Technologies
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Modules
- **UI Components**: Shadcn/ui + Custom Components
- **State Management**: React Query + Zustand
- **Form Handling**: React Hook Form + Zod Validation
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend Technologies
- **Runtime**: Node.js 18+
- **Framework**: Express.js + TypeScript
- **Database**: PostgreSQL 15
- **ORM**: Prisma
- **Authentication**: NextAuth.js + JWT
- **File Storage**: AWS S3 or Cloudinary
- **Email Service**: Resend or SendGrid
- **Cache**: Redis

### Infrastructure & DevOps
- **Hosting**: Vercel (Frontend) + Railway/Vercel (Backend)
- **Database Hosting**: File-based SQLite → Supabase/Railway PostgreSQL
- **CDN**: Vercel Edge Network
- **Monitoring**: Vercel Analytics + Sentry
- **CI/CD**: GitHub Actions
- **Domain**: Custom domain with SSL

---

## System Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client/User   │◄──►│   Next.js App   │◄──►│  Backend API    │
│   (Browser)     │    │   (Frontend)    │    │   (Express)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                ▲                        ▲
                                │                        │
                       ┌─────────────────┐    ┌─────────────────┐
                       │   Admin Panel   │    │   PostgreSQL    │
                       │    (CMS UI)     │    │   Database      │
                       └─────────────────┘    └─────────────────┘
                                                        ▲
                                              ┌─────────────────┐
                                              │   File Storage  │
                                              │   (S3/Cloud)    │
                                              └─────────────────┘
```

---

## Frontend Architecture (Next.js)

### Project Structure
```
connect-website/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── (main)/            # Main site group
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── palvelut/      # Services pages
│   │   │   ├── metodimme/     # Our Method
│   │   │   ├── tarinat/       # Success Stories
│   │   │   ├── tietoa/        # About Us
│   │   │   └── yhteystiedot/  # Contact
│   │   ├── admin/             # Admin panel group
│   │   │   ├── layout.tsx     # Admin layout
│   │   │   ├── page.tsx       # Dashboard
│   │   │   ├── sisalto/       # Content management
│   │   │   ├── asiakkaat/     # Client management
│   │   │   └── asetukset/     # Settings
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication
│   │   │   ├── content/       # Content CRUD
│   │   │   ├── contact/       # Contact forms
│   │   │   └── webhooks/      # External integrations
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── loading.tsx        # Loading UI
│   ├── components/            # Reusable components
│   │   ├── ui/               # Base UI components
│   │   ├── forms/            # Form components
│   │   ├── layout/           # Layout components
│   │   ├── content/          # Content display
│   │   └── admin/            # Admin components
│   ├── lib/                  # Utility libraries
│   │   ├── auth.ts           # Authentication config
│   │   ├── database.ts       # Database client
│   │   ├── validations.ts    # Schema validations
│   │   ├── utils.ts          # Helper functions
│   │   └── constants.ts      # App constants
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript definitions
│   └── styles/               # Additional styles
├── public/                   # Static assets
│   ├── images/              # Optimized images
│   ├── icons/               # SVG icons
│   └── documents/           # Downloadable files
├── prisma/                  # Database schema
├── docs/                    # Documentation
└── tests/                   # Test files
```

### Key Frontend Features

#### Multi-Language Support
```typescript
// lib/i18n.ts
export const languages = {
  fi: 'Suomi',
  en: 'English',
  sv: 'Svenska'
} as const;

export type Language = keyof typeof languages;

// app/[lang]/layout.tsx
export default function LocalizedLayout({
  children,
  params: { lang }
}: {
  children: React.ReactNode;
  params: { lang: Language };
}) {
  return (
    <html lang={lang}>
      <body>
        <LanguageProvider language={lang}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
```

#### Content Management Integration
```typescript
// hooks/useContent.ts
export function useContent(type: ContentType, lang: Language) {
  return useQuery({
    queryKey: ['content', type, lang],
    queryFn: () => fetchContent(type, lang),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// components/content/DynamicContent.tsx
export function DynamicContent({ 
  type, 
  slug, 
  fallback 
}: ContentProps) {
  const { data, isLoading } = useContent(type, useLanguage());
  
  if (isLoading) return <ContentSkeleton />;
  
  return (
    <div className="prose max-w-none">
      {data?.content || fallback}
    </div>
  );
}
```

#### Performance Optimization
```typescript
// next.config.js
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['res.cloudinary.com', 's3.amazonaws.com'],
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
  // Bundle analyzer
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks.cacheGroups = {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          priority: 10,
          chunks: 'all',
        },
      };
    }
    return config;
  },
};
```

---

## Backend Architecture (Express.js + Prisma)

### API Structure
```
backend/
├── src/
│   ├── controllers/           # Request handlers
│   │   ├── auth.controller.ts
│   │   ├── content.controller.ts
│   │   ├── client.controller.ts
│   │   ├── contact.controller.ts
│   │   └── analytics.controller.ts
│   ├── middleware/            # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── validation.middleware.ts
│   │   ├── rate-limit.middleware.ts
│   │   └── error.middleware.ts
│   ├── routes/               # API routes
│   │   ├── auth.routes.ts
│   │   ├── content.routes.ts
│   │   ├── admin.routes.ts
│   │   └── public.routes.ts
│   ├── services/             # Business logic
│   │   ├── content.service.ts
│   │   ├── email.service.ts
│   │   ├── file.service.ts
│   │   └── analytics.service.ts
│   ├── utils/                # Utility functions
│   │   ├── database.ts
│   │   ├── validation.ts
│   │   ├── encryption.ts
│   │   └── logger.ts
│   ├── types/                # TypeScript types
│   └── app.ts                # Express app setup
├── prisma/                   # Database schema
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── uploads/                  # Temporary file storage
└── logs/                     # Application logs
```

### Database Schema (Prisma)

```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Content Management
model ContentType {
  id          String    @id @default(cuid())
  name        String    @unique
  description String?
  fields      Json      // Dynamic field schema
  content     Content[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Content {
  id          String      @id @default(cuid())
  slug        String
  type        ContentType @relation(fields: [typeId], references: [id])
  typeId      String
  language    Language    @default(FI)
  title       String
  data        Json        // Dynamic content data
  status      Status      @default(DRAFT)
  publishedAt DateTime?
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  authorId    String
  author      User        @relation(fields: [authorId], references: [id])
  
  @@unique([slug, language])
}

// User Management
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  role      Role     @default(EDITOR)
  password  String
  avatar    String?
  lastLogin DateTime?
  content   Content[]
  sessions  Session[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Session {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())
}

// Client Management
model Client {
  id          String         @id @default(cuid())
  name        String
  email       String
  phone       String?
  company     String?
  industry    Industry?
  status      ClientStatus   @default(LEAD)
  source      LeadSource     @default(WEBSITE)
  projects    Project[]
  inquiries   Inquiry[]
  notes       ClientNote[]
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt
}

model Project {
  id          String        @id @default(cuid())
  title       String
  description String?
  type        ProjectType
  status      ProjectStatus @default(PLANNING)
  budget      Decimal?
  startDate   DateTime?
  endDate     DateTime?
  clientId    String
  client      Client        @relation(fields: [clientId], references: [id])
  timeline    Timeline[]
  files       ProjectFile[]
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt
}

// Contact & Lead Management
model Inquiry {
  id          String      @id @default(cuid())
  name        String
  email       String
  phone       String?
  company     String?
  message     String
  type        InquiryType @default(GENERAL)
  status      InquiryStatus @default(NEW)
  source      String?     // UTM source
  clientId    String?
  client      Client?     @relation(fields: [clientId], references: [id])
  followUps   FollowUp[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

model FollowUp {
  id        String    @id @default(cuid())
  inquiryId String
  inquiry   Inquiry   @relation(fields: [inquiryId], references: [id])
  note      String
  type      FollowUpType
  dueDate   DateTime?
  completed Boolean   @default(false)
  userId    String
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
}

// Media Management
model Media {
  id          String    @id @default(cuid())
  filename    String
  originalName String
  mimetype    String
  size        Int
  url         String
  alt         String?
  caption     String?
  folder      String?   @default("uploads")
  uploadedBy  String
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

// Analytics & Tracking
model PageView {
  id        String   @id @default(cuid())
  path      String
  title     String?
  referrer  String?
  userAgent String?
  ip        String?
  country   String?
  city      String?
  duration  Int?     // Session duration in seconds
  createdAt DateTime @default(now())
}

model ContactSubmission {
  id        String   @id @default(cuid())
  formType  String   // consultation, contact, newsletter
  data      Json     // Form data
  ip        String?
  userAgent String?
  source    String?  // UTM tracking
  createdAt DateTime @default(now())
}

// Enums
enum Language {
  FI
  EN
  SV
}

enum Status {
  DRAFT
  PUBLISHED
  ARCHIVED
}

enum Role {
  ADMIN
  EDITOR
  VIEWER
}

enum ClientStatus {
  LEAD
  PROSPECT
  ACTIVE
  COMPLETED
  INACTIVE
}

enum ProjectType {
  FOUNDATION
  GROWTH
  LEADERSHIP
  CUSTOM
}

enum ProjectStatus {
  PLANNING
  IN_PROGRESS
  REVIEW
  COMPLETED
  ON_HOLD
}

enum InquiryType {
  CONSULTATION
  GENERAL
  SUPPORT
  PARTNERSHIP
}

enum InquiryStatus {
  NEW
  CONTACTED
  QUALIFIED
  CONVERTED
  CLOSED
}

enum LeadSource {
  WEBSITE
  REFERRAL
  GOOGLE
  SOCIAL
  EMAIL
  PHONE
  EVENT
}

enum Industry {
  RESTAURANT
  RETAIL
  CONSULTING
  HEALTHCARE
  TECHNOLOGY
  MANUFACTURING
  SERVICES
  OTHER
}

enum FollowUpType {
  EMAIL
  PHONE
  MEETING
  PROPOSAL
  CONTRACT
}
```

### API Endpoints Structure

```typescript
// routes/content.routes.ts
export const contentRoutes = {
  // Public content endpoints
  'GET /api/content/:type/:slug?': 'getContent',
  'GET /api/pages/:slug': 'getPage',
  'GET /api/blog': 'getBlogPosts',
  'GET /api/case-studies': 'getCaseStudies',
  'GET /api/services': 'getServices',
  
  // Admin content endpoints (protected)
  'POST /api/admin/content': 'createContent',
  'PUT /api/admin/content/:id': 'updateContent',
  'DELETE /api/admin/content/:id': 'deleteContent',
  'POST /api/admin/content/:id/publish': 'publishContent',
  'POST /api/admin/media': 'uploadMedia',
};

// controllers/content.controller.ts
export class ContentController {
  async getContent(req: Request, res: Response) {
    const { type, slug } = req.params;
    const { lang = 'fi' } = req.query;
    
    try {
      const content = await contentService.getBySlug(
        type, 
        slug, 
        lang as Language
      );
      
      if (!content) {
        return res.status(404).json({ 
          error: 'Content not found' 
        });
      }
      
      // Cache for 5 minutes
      res.set('Cache-Control', 'public, max-age=300');
      res.json(content);
    } catch (error) {
      next(error);
    }
  }
  
  async createContent(req: Request, res: Response) {
    const { title, type, data, language } = req.body;
    const authorId = req.user.id;
    
    try {
      const content = await contentService.create({
        title,
        type,
        data,
        language,
        authorId,
        slug: generateSlug(title)
      });
      
      res.status(201).json(content);
    } catch (error) {
      next(error);
    }
  }
}
```

---

## Content Management System Features

### Admin Dashboard
```typescript
// app/admin/page.tsx
export default function AdminDashboard() {
  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: fetchDashboardStats
  });
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        title="Total Content" 
        value={stats.totalContent}
        icon={FileText}
        trend={stats.contentTrend}
      />
      <StatCard 
        title="New Inquiries" 
        value={stats.newInquiries}
        icon={Mail}
        trend={stats.inquiryTrend}
      />
      <StatCard 
        title="Active Projects" 
        value={stats.activeProjects}
        icon={Briefcase}
        trend={stats.projectTrend}
      />
      <StatCard 
        title="Monthly Visitors" 
        value={stats.monthlyVisitors}
        icon={Users}
        trend={stats.visitorTrend}
      />
    </div>
  );
}
```

### Content Editor
```typescript
// components/admin/ContentEditor.tsx
export function ContentEditor({ contentId }: { contentId?: string }) {
  const [content, setContent] = useState<Content | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  
  const { mutate: saveContent } = useMutation({
    mutationFn: contentId ? updateContent : createContent,
    onSuccess: () => {
      toast.success('Content saved successfully');
      queryClient.invalidateQueries(['content']);
    }
  });
  
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center p-4 border-b">
        <div className="flex items-center space-x-4">
          <Select value={content?.language} onValueChange={setLanguage}>
            <SelectItem value="fi">Suomi</SelectItem>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="sv">Svenska</SelectItem>
          </Select>
          <Select value={content?.status} onValueChange={setStatus}>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="published">Published</SelectItem>
          </Select>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline"
            onClick={() => setIsPreview(!isPreview)}
          >
            {isPreview ? 'Edit' : 'Preview'}
          </Button>
          <Button onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
      
      <div className="flex-1 flex">
        {isPreview ? (
          <ContentPreview content={content} />
        ) : (
          <RichTextEditor 
            value={content?.data}
            onChange={setContent}
          />
        )}
      </div>
    </div>
  );
}
```

### Media Management
```typescript
// components/admin/MediaLibrary.tsx
export function MediaLibrary() {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const { data: media, isLoading } = useQuery({
    queryKey: ['media'],
    queryFn: fetchMedia
  });
  
  const uploadMutation = useMutation({
    mutationFn: uploadFiles,
    onSuccess: () => {
      queryClient.invalidateQueries(['media']);
      toast.success('Files uploaded successfully');
    }
  });
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Media Library</h2>
        <FileUploadButton 
          onUpload={uploadMutation.mutate}
          multiple
        />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {media?.map((file) => (
          <MediaItem
            key={file.id}
            file={file}
            selected={selectedFiles.includes(file.id)}
            onSelect={toggleSelection}
          />
        ))}
      </div>
      
      {selectedFiles.length > 0 && (
        <BulkActions 
          selectedFiles={selectedFiles}
          onAction={handleBulkAction}
        />
      )}
    </div>
  );
}
```

---

## Authentication & Authorization

### NextAuth.js Configuration
```typescript
// lib/auth.ts
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });
        
        if (!user) return null;
        
        const isValid = await bcrypt.compare(
          credentials.password, 
          user.password
        );
        
        if (!isValid) return null;
        
        // Update last login
        await prisma.user.update({
          where: { id: user.id },
          data: { lastLogin: new Date() }
        });
        
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        };
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  pages: {
    signIn: '/admin/kirjaudu',
    error: '/admin/kirjaudu'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!;
        session.user.role = token.role as Role;
      }
      return session;
    }
  }
};
```

### Role-Based Access Control
```typescript
// middleware/auth.middleware.ts
export function requireAuth(roles?: Role[]) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        return res.status(401).json({ error: 'No token provided' });
      }
      
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId }
      });
      
      if (!user) {
        return res.status(401).json({ error: 'User not found' });
      }
      
      if (roles && !roles.includes(user.role)) {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }
      
      req.user = user;
      next();
    } catch (error) {
      res.status(401).json({ error: 'Invalid token' });
    }
  };
}

// Usage in routes
router.post('/admin/content', 
  requireAuth(['ADMIN', 'EDITOR']), 
  createContent
);
```

---

## Performance Optimization

### Caching Strategy
```typescript
// lib/cache.ts
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL!);

export class CacheService {
  static async get<T>(key: string): Promise<T | null> {
    const cached = await redis.get(key);
    return cached ? JSON.parse(cached) : null;
  }
  
  static async set(
    key: string, 
    value: any, 
    ttl: number = 300
  ): Promise<void> {
    await redis.setex(key, ttl, JSON.stringify(value));
  }
  
  static async invalidate(pattern: string): Promise<void> {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  }
}

// services/content.service.ts
export class ContentService {
  async getBySlug(type: string, slug: string, lang: Language) {
    const cacheKey = `content:${type}:${slug}:${lang}`;
    
    // Try cache first
    let content = await CacheService.get(cacheKey);
    
    if (!content) {
      content = await prisma.content.findFirst({
        where: {
          type: { name: type },
          slug,
          language: lang,
          status: 'PUBLISHED'
        },
        include: {
          type: true,
          author: {
            select: { name: true, avatar: true }
          }
        }
      });
      
      if (content) {
        // Cache for 5 minutes
        await CacheService.set(cacheKey, content, 300);
      }
    }
    
    return content;
  }
}
```

### Image Optimization
```typescript
// components/OptimizedImage.tsx
import Image from 'next/image';
import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      
      <Image
        src={error ? '/images/placeholder.jpg' : src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoadingComplete={() => setIsLoading(false)}
        onError={() => {
          setError(true);
          setIsLoading(false);
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
}
```

---

## Security Implementation

### TypeScript Types (SQLite Enums)
```typescript
// types/database.ts - Define types for SQLite string enums
export type Language = 'FI' | 'EN' | 'SV';
export type Status = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type Role = 'ADMIN' | 'EDITOR' | 'VIEWER';
export type ClientStatus = 'LEAD' | 'PROSPECT' | 'ACTIVE' | 'COMPLETED' | 'INACTIVE';
export type ProjectType = 'FOUNDATION' | 'GROWTH' | 'LEADERSHIP' | 'CUSTOM';
export type ProjectStatus = 'PLANNING' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETED' | 'ON_HOLD';
export type InquiryType = 'CONSULTATION' | 'GENERAL' | 'SUPPORT' | 'PARTNERSHIP';
export type InquiryStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'CLOSED';
export type LeadSource = 'WEBSITE' | 'REFERRAL' | 'GOOGLE' | 'SOCIAL' | 'EMAIL' | 'PHONE' | 'EVENT';
export type Industry = 'RESTAURANT' | 'RETAIL' | 'CONSULTING' | 'HEALTHCARE' | 'TECHNOLOGY' | 'MANUFACTURING' | 'SERVICES' | 'OTHER';
export type FollowUpType = 'EMAIL' | 'PHONE' | 'MEETING' | 'PROPOSAL' | 'CONTRACT';

// Validation helpers
export const LANGUAGES: Language[] = ['FI', 'EN', 'SV'];
export const STATUSES: Status[] = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];
export const ROLES: Role[] = ['ADMIN', 'EDITOR', 'VIEWER'];
export const CLIENT_STATUSES: ClientStatus[] = ['LEAD', 'PROSPECT', 'ACTIVE', 'COMPLETED', 'INACTIVE'];
export const PROJECT_TYPES: ProjectType[] = ['FOUNDATION', 'GROWTH', 'LEADERSHIP', 'CUSTOM'];
export const PROJECT_STATUSES: ProjectStatus[] = ['PLANNING', 'IN_PROGRESS', 'REVIEW', 'COMPLETED', 'ON_HOLD'];

// Usage in validation
import { z } from 'zod';

export const contentSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  type: z.string().min(1),
  language: z.enum(['FI', 'EN', 'SV']),
  data: z.string(), // JSON string in SQLite
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED'])
});
```

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'a', 'img', 'blockquote', 'code', 'pre'
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class']
  });
}

// middleware/validation.middleware.ts
export function validateBody(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: 'Validation failed',
          details: error.errors
        });
      }
      next(error);
    }
  };
}
```

### Rate Limiting
```typescript
// middleware/rate-limit.middleware.ts
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL!);

export const apiLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rl:api:'
  }),
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

export const contactLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rl:contact:'
  }),
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit contact form submissions
  message: {
    error: 'Too many contact submissions, please try again later.'
  }
});
```

---

## File Upload & Media Management

### File Upload Service
```typescript
// services/file.service.ts
import multer from 'multer';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import sharp from 'sharp';

const s3Client = new S3Client({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
  }
});

export class FileService {
  static upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB
    },
    fileFilter: (req, file, cb) => {
      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Invalid file type'));
      }
    }
  });
  
  static async uploadToS3(
    file: Express.Multer.File,
    folder: string = 'uploads'
  ): Promise<string> {
    const filename = `${Date.now()}-${file.originalname}`;
    const key = `${folder}/${filename}`;
    
    let buffer = file.buffer;
    
    // Optimize images
    if (file.mimetype.startsWith('image/')) {
      buffer = await sharp(file.buffer)
        .resize(1920, 1080, { 
          fit: 'inside', 
          withoutEnlargement: true 
        })
        .jpeg({ quality: 85 })
        .toBuffer();
    }
    
    await s3Client.send(new PutObjectCommand({
      Bucket: process.env.S3_BUCKET!,
      Key: key,
      Body: buffer,
      ContentType: file.mimetype,
      ACL: 'public-read'
    }));
    
    const url = `https://${process.env.S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
    
    // Save to database
    await prisma.media.create({
      data: {
        filename,
        originalName: file.originalname,
        mimetype: file.mimetype,
        size: buffer.length,
        url,
        folder,
        uploadedBy: 'system' // Replace with actual user ID
      }
    });
    
    return url;
  }
}
```

---

## Analytics & Monitoring

### Custom Analytics Service
```typescript
// services/analytics.service.ts
export class AnalyticsService {
  static async trackPageView(data: {
    path: string;
    title?: string;
    referrer?: string;
    userAgent?: string;
    ip?: string;
  }) {
    // Get location from IP
    const location = await this.getLocationFromIP(data.ip);
    
    await prisma.pageView.create({
      data: {
        ...data,
        country: location?.country,
        city: location?.city
      }
    });
  }
  
  static async trackContactSubmission(data: {
    formType: string;
    formData: any;
    ip?: string;
    userAgent?: string;
    source?: string;
  }) {
    await prisma.contactSubmission.create({
      data: {
        formType: data.formType,
        data: data.formData,
        ip: data.ip,
        userAgent: data.userAgent,
        source: data.source
      }
    });
  }
  
  static async getDashboardStats(dateRange: {
    start: Date;
    end: Date;
  }) {
    const [
      totalContent,
      newInquiries,
      activeProjects,
      pageViews
    ] = await Promise.all([
      prisma.content.count({
        where: { status: 'PUBLISHED' }
      }),
      prisma.inquiry.count({
        where: {
          createdAt: {
            gte: dateRange.start,
            lte: dateRange.end
          }
        }
      }),
      prisma.project.count({
        where: { status: 'IN_PROGRESS' }
      }),
      prisma.pageView.count({
        where: {
          createdAt: {
            gte: dateRange.start,
            lte: dateRange.end
          }
        }
      })
    ]);
    
    return {
      totalContent,
      newInquiries,
      activeProjects,
      monthlyVisitors: pageViews
    };
  }
}
```

### Error Monitoring
```typescript
// lib/error-tracking.ts
import * as Sentry from '@sentry/nextjs';

export function initSentry() {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    tracesSampleRate: 0.1,
    integrations: [
      new Sentry.Integrations.Http({ tracing: true }),
    ]
  });
}

export class ErrorHandler {
  static handle(error: Error, req?: Request) {
    console.error('Application Error:', error);
    
    if (process.env.NODE_ENV === 'production') {
      Sentry.captureException(error, {
        user: req?.user ? {
          id: req.user.id,
          email: req.user.email
        } : undefined,
        extra: {
          url: req?.url,
          method: req?.method,
          ip: req?.ip
        }
      });
    }
  }
  
  static middleware(
    err: Error, 
    req: Request, 
    res: Response, 
    next: NextFunction
  ) {
    this.handle(err, req);
    
    if (res.headersSent) {
      return next(err);
    }
    
    const status = err.status || 500;
    const message = process.env.NODE_ENV === 'production' 
      ? 'Something went wrong' 
      : err.message;
    
    res.status(status).json({
      error: message,
      ...(process.env.NODE_ENV === 'development' && {
        stack: err.stack
      })
    });
  }
}
```

---

## Deployment & Infrastructure

### Vercel Configuration
```javascript
// vercel.json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    }
  ],
  "env": {
    "DATABASE_URL": "@database-url",
    "NEXTAUTH_SECRET": "@nextauth-secret",
    "NEXTAUTH_URL": "@nextauth-url"
  },
  "functions": {
    "app/api/*/route.ts": {
      "maxDuration": 30
    }
  }
}
```

### Docker Configuration
```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN yarn build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Development Workflow

### Environment Setup
```bash
# .env.local
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/connect_db"

# Authentication
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# File Storage
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
AWS_REGION="eu-north-1"
S3_BUCKET="connect-media"

# Email
RESEND_API_KEY="your-resend-key"

# Analytics
GOOGLE_ANALYTICS_ID="G-XXXXXXXXXX"
SENTRY_DSN="your-sentry-dsn"

# Cache
REDIS_URL="redis://localhost:6379"
```

### Development Scripts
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
    "test:watch": "jest --watch",
    "e2e": "playwright test",
    "storybook": "storybook dev -p 6006"
  }
}
```

---

## Testing Strategy

### Unit Tests (Jest + React Testing Library)
```typescript
// __tests__/components/ContentEditor.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ContentEditor } from '@/components/admin/ContentEditor';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false }
    }
  });
  
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('ContentEditor', () => {
  it('should save content successfully', async () => {
    render(<ContentEditor />, { wrapper: createWrapper() });
    
    const titleInput = screen.getByLabelText(/title/i);
    const contentEditor = screen.getByRole('textbox');
    const saveButton = screen.getByRole('button', { name: /save/i });
    
    fireEvent.change(titleInput, { 
      target: { value: 'Test Content' } 
    });
    fireEvent.change(contentEditor, { 
      target: { value: 'Test content body' } 
    });
    fireEvent.click(saveButton);
    
    await waitFor(() => {
      expect(screen.getByText(/saved successfully/i)).toBeInTheDocument();
    });
  });
});
```

### Integration Tests (Playwright)
```typescript
// e2e/admin-workflow.spec.ts
import { test, expect } from '@playwright/test';

test('admin can create and publish content', async ({ page }) => {
  // Login
  await page.goto('/admin/kirjaudu');
  await page.fill('[name="email"]', 'admin@connect.fi');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  
  // Navigate to content creation
  await page.goto('/admin/sisalto/uusi');
  
  // Fill content form
  await page.fill('[name="title"]', 'New Blog Post');
  await page.selectOption('[name="type"]', 'blog');
  await page.fill('[data-testid="content-editor"]', 'This is a test blog post content.');
  
  // Save as draft
  await page.click('button:has-text("Save")');
  await expect(page.locator('text=Content saved')).toBeVisible();
  
  // Publish content
  await page.click('button:has-text("Publish")');
  await expect(page.locator('text=Content published')).toBeVisible();
  
  // Verify on frontend
  await page.goto('/blog/new-blog-post');
  await expect(page.locator('h1:has-text("New Blog Post")')).toBeVisible();
});
```

---

## Scalability & Future Considerations

### Database Optimization
```sql
-- Database indexes for performance
CREATE INDEX idx_content_slug_lang ON content(slug, language);
CREATE INDEX idx_content_type_status ON content(type_id, status);
CREATE INDEX idx_pageviews_path_date ON page_view(path, created_at);
CREATE INDEX idx_inquiries_status_date ON inquiry(status, created_at);

-- Partitioning for large tables
CREATE TABLE page_view_2024 PARTITION OF page_view
FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');
```

### Microservices Migration Path
```typescript
// Future microservices structure
interface MicroserviceArchitecture {
  contentService: {
    responsibilities: ['content CRUD', 'content publishing', 'content search'];
    database: 'postgresql';
    api: 'GraphQL';
  };
  
  mediaService: {
    responsibilities: ['file upload', 'image processing', 'CDN management'];
    storage: 'S3 + CloudFront';
    api: 'REST';
  };
  
  analyticsService: {
    responsibilities: ['page tracking', 'event tracking', 'reporting'];
    database: 'ClickHouse';
    api: 'REST';
  };
  
  notificationService: {
    responsibilities: ['email sending', 'push notifications', 'SMS'];
    queue: 'Bull/Redis';
    api: 'Event-driven';
  };
}
```

### International Expansion
```typescript
// Multi-region deployment configuration
interface RegionConfig {
  regions: {
    eu: {
      primary: 'eu-north-1'; // Stockholm
      database: 'eu-north-1';
      cdn: 'CloudFront EU';
      domains: ['connect.fi', 'connect.se'];
    };
    
    us: {
      primary: 'us-east-1';
      database: 'us-east-1';
      cdn: 'CloudFront US';
      domains: ['connect.com'];
    };
  };
  
  dataSync: {
    strategy: 'eventual consistency';
    replication: 'async';
    conflictResolution: 'timestamp-based';
  };
}
```

---

## Conclusion

This architecture document provides a comprehensive foundation for building Connect's website using Next.js with a robust backend content management system. The architecture is designed to:

- **Support rapid development** with modern frameworks and tools
- **Scale efficiently** from startup to international agency
- **Maintain security** with proper authentication and validation
- **Deliver performance** through caching and optimization
- **Enable content management** with a user-friendly admin interface
- **Provide analytics** for data-driven decision making

The modular structure allows for iterative development, starting with core functionality and expanding features as the business grows. The technology choices balance cutting-edge capabilities with proven stability, ensuring Connect can deliver exceptional digital experiences for their clients while maintaining their own competitive edge.

---

*Document Version: 1.0*  
*Last Updated: September 2025*  
*Status: Technical Architecture Specification*