# Design Document

## Overview

The Portfolio Admin CMS is a full-stack content management system built within a Next.js application that enables dynamic management of portfolio content through a secure admin dashboard. The system maintains the existing public-facing portfolio while adding a complete backend infrastructure with authentication, API routes, database integration, and an intuitive admin interface.

The architecture follows a monolithic approach where both the public portfolio and admin dashboard coexist in a single Next.js project, sharing components, styles, and infrastructure while maintaining clear separation of concerns through route-based organization.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js Application                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │  Public Routes   │         │  Admin Routes    │          │
│  │  /               │         │  /admin/*        │          │
│  │  /#about         │         │  (Protected)     │          │
│  │  /#projects      │         └──────────────────┘          │
│  │  /#contact       │                                        │
│  └──────────────────┘                                        │
│                                                               │
│  ┌──────────────────────────────────────────────┐           │
│  │           API Routes (/app/api/admin/*)      │           │
│  │  - /auth/login, /auth/logout                 │           │
│  │  - /projects (GET, POST, PUT, DELETE)        │           │
│  │  - /techstack (GET, POST, PUT, DELETE)       │           │
│  │  - /hero (GET, PUT)                          │           │
│  │  - /about (GET, PUT)                         │           │
│  │  - /testimonials (GET, POST, PUT, DELETE)    │           │
│  │  - /settings (GET, PUT)                      │           │
│  │  - /changelog (GET, POST)                    │           │
│  │  - /upload (POST)                            │           │
│  └──────────────────────────────────────────────┘           │
│                                                               │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
              ┌──────────────────┐
              │   Middleware     │
              │  (Auth Guard)    │
              └──────────────────┘
                        │
                        ▼
              ┌──────────────────┐
              │    Database      │
              │  (Prisma + PG)   │
              │   or Supabase    │
              └──────────────────┘
```

### Technology Stack

- **Frontend Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion, GSAP
- **Forms**: React Hook Form + Zod validation
- **Backend Platform**: Supabase (Database + Auth + Storage)
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **State Management**: React Context API for admin state
- **API**: Next.js API Routes + Supabase Client

### Directory Structure (Current + Planned)

```
portfolio/
├── app/
│   ├── page.tsx               # Main portfolio page (EXISTING - DON'T MODIFY)
│   ├── layout.tsx             # Root layout (EXISTING - DON'T MODIFY)
│   ├── globals.css            # Global styles (EXISTING)
│   ├── assets/                # Static assets (EXISTING)
│   │   └── about.png
│   ├── admin/                 # Admin routes (EXISTING - ENHANCE)
│   │   ├── page.tsx           # Dashboard (EXISTS)
│   │   ├── layout.tsx         # Admin layout (TO CREATE)
│   │   ├── projects/          # (EXISTS)
│   │   │   └── page.tsx
│   │   ├── techstack/         # (EXISTS)
│   │   │   └── page.tsx
│   │   ├── hero/              # (EXISTS)
│   │   │   └── page.tsx
│   │   ├── about/             # (EXISTS)
│   │   │   └── page.tsx
│   │   ├── journey/           # (EXISTS - may rename)
│   │   │   └── page.tsx
│   │   ├── testimonia/        # (EXISTS - rename to testimonials)
│   │   │   └── page.tsx
│   │   ├── contact/           # (EXISTS)
│   │   │   └── page.tsx
│   │   ├── footer/            # (EXISTS)
│   │   │   └── page.tsx
│   │   └── settings/          # (EXISTS)
│   │       └── page.tsx
│   ├── api/                   # API routes (EXISTING - ENHANCE)
│   │   ├── auth/              # (EXISTS - CONVERT TO SUPABASE)
│   │   ├── projects/          # (EXISTS - CONVERT TO SUPABASE)
│   │   ├── techstack/         # (EXISTS - CONVERT TO SUPABASE)
│   │   ├── hero/              # (EXISTS - CONVERT TO SUPABASE)
│   │   ├── about/             # (EXISTS - CONVERT TO SUPABASE)
│   │   ├── journey/           # (EXISTS)
│   │   ├── testimonia/        # (EXISTS - rename to testimonials)
│   │   ├── contact/           # (EXISTS)
│   │   ├── footer/            # (EXISTS)
│   │   └── upload/            # (EXISTS - CONVERT TO SUPABASE STORAGE)
│   ├── login/                 # Login page (TO CREATE)
│   │   └── page.tsx
│   └── middleware.ts          # Auth middleware (EXISTS - ENHANCE)
├── components/
│   ├── admin/                 # Admin components (TO CREATE)
│   │   ├── AdminLayout.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── AdminHeader.tsx
│   │   ├── DataTable.tsx
│   │   ├── FormField.tsx
│   │   └── ImageUpload.tsx
│   ├── sections/              # Public sections (EXISTING - DON'T MODIFY YET)
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   └── Experience.tsx
│   ├── layout/                # Layout components (EXISTING)
│   │   ├── NavbarNew.tsx
│   │   ├── Footer.tsx
│   │   └── CustomCursor.tsx
│   ├── ui/                    # UI components (EXISTING)
│   ├── animations/            # Animation components (EXISTING)
│   └── 3d/                    # 3D components (EXISTING)
├── lib/
│   ├── supabase/              # Supabase clients (TO CREATE)
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── admin.ts
│   ├── auth.ts                # Auth utilities (EXISTS - ENHANCE)
│   ├── db.ts                  # Database utilities (EXISTS - CONVERT TO SUPABASE)
│   ├── cloud.ts               # Cloud utilities (EXISTS)
│   ├── validator.ts           # Validation (EXISTS)
│   ├── utils.ts               # General utilities (EXISTS)
│   ├── animations.ts          # Animation utilities (EXISTS)
│   ├── gsap-animations.ts     # GSAP utilities (EXISTS)
│   └── validations/           # Zod schemas (TO CREATE)
│       ├── project.ts
│       ├── techstack.ts
│       ├── hero.ts
│       └── about.ts
├── hooks/                     # Custom hooks (EXISTING)
│   ├── useMagneticHover.ts
│   ├── useMousePosition.ts
│   └── useScrollAnimation.ts
├── supabase/                  # Supabase config (TO CREATE)
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seed.sql
├── public/                    # Public assets (EXISTING)
│   └── uploads/               # Uploaded images (TO CREATE)
├── prisma/                    # Prisma (EXISTS - WILL REMOVE)
│   └── schema.prisma
├── changelog.md               # Changelog (EXISTS - ENHANCE)
└── CHANGELOG.md               # Project changelog (TO CREATE IF NEEDED)
```

**Key Notes:**
- ✅ **EXISTING** = Already in your project, we'll enhance/integrate
- 🆕 **TO CREATE** = New files we'll add
- ⚠️ **DON'T MODIFY YET** = Leave untouched until Phase 2
- 🔄 **CONVERT TO SUPABASE** = Update to use Supabase instead of current implementation

## Components and Interfaces

### Authentication System

#### Session Management
```typescript
interface Session {
  user: {
    id: string;
    email: string;
    name: string;
  };
  expires: string;
}
```

#### Auth Middleware
- Protects all `/admin/*` routes
- Validates session on each request
- Redirects unauthenticated users to `/login`
- Allows public routes without authentication

### Admin Dashboard Components

#### AdminLayout
- Persistent sidebar navigation
- Header with user info and logout
- Responsive design (mobile drawer)
- Breadcrumb navigation

#### AdminSidebar
```typescript
interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Projects', href: '/admin/projects', icon: FolderKanban },
  { label: 'Tech Stack', href: '/admin/techstack', icon: Code2 },
  { label: 'Hero Section', href: '/admin/hero', icon: Sparkles },
  { label: 'About Section', href: '/admin/about', icon: User },
  { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];
```

#### DataTable Component
- Generic reusable table for listing entities
- Sorting, filtering, pagination
- Bulk actions support
- Responsive design

```typescript
interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  onAdd?: () => void;
}
```

#### ImageUpload Component
- Drag-and-drop support
- Image preview
- File validation (type, size)
- Progress indicator
- Crop/resize options

```typescript
interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  maxSize?: number; // in MB
  aspectRatio?: number;
}
```

### API Client

```typescript
class AdminAPIClient {
  async getProjects(): Promise<Project[]>;
  async getProject(id: string): Promise<Project>;
  async createProject(data: CreateProjectInput): Promise<Project>;
  async updateProject(id: string, data: UpdateProjectInput): Promise<Project>;
  async deleteProject(id: string): Promise<void>;
  
  async getTechStack(): Promise<TechStack[]>;
  async updateTechStack(data: TechStack[]): Promise<void>;
  
  async getHero(): Promise<HeroContent>;
  async updateHero(data: HeroContent): Promise<void>;
  
  async getAbout(): Promise<AboutContent>;
  async updateAbout(data: AboutContent): Promise<void>;
  
  async getTestimonials(): Promise<Testimonial[]>;
  async createTestimonial(data: CreateTestimonialInput): Promise<Testimonial>;
  async updateTestimonial(id: string, data: UpdateTestimonialInput): Promise<Testimonial>;
  async deleteTestimonial(id: string): Promise<void>;
  
  async uploadImage(file: File): Promise<{ url: string }>;
  
  async logChange(entry: ChangelogEntry): Promise<void>;
}
```

## Data Models

### Database Schema (Supabase SQL)

```sql
-- Users table (managed by Supabase Auth)
-- auth.users table is automatically created by Supabase

-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  role TEXT NOT NULL,
  impact TEXT[] NOT NULL,
  tags TEXT[] NOT NULL,
  live_url TEXT,
  github_url TEXT,
  featured BOOLEAN DEFAULT false,
  gradient TEXT NOT NULL,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- TechStack table
CREATE TABLE tech_stack (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  proficiency INTEGER CHECK (proficiency >= 1 AND proficiency <= 100),
  icon TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Hero content table (singleton)
CREATE TABLE hero_content (
  id TEXT PRIMARY KEY DEFAULT 'hero',
  headline TEXT NOT NULL,
  subtext TEXT NOT NULL,
  cta_text TEXT NOT NULL,
  cta_link TEXT NOT NULL,
  image TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- About content table (singleton)
CREATE TABLE about_content (
  id TEXT PRIMARY KEY DEFAULT 'about',
  journey_text TEXT NOT NULL,
  years_experience TEXT NOT NULL,
  projects_completed TEXT NOT NULL,
  happy_clients TEXT NOT NULL,
  satisfaction_rate TEXT NOT NULL,
  image TEXT,
  skills JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials table
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  text TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Changelog entries table
CREATE TABLE changelog_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id TEXT,
  details TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tech_stack ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE changelog_entries ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON tech_stack FOR SELECT USING (true);
CREATE POLICY "Public read access" ON hero_content FOR SELECT USING (true);
CREATE POLICY "Public read access" ON about_content FOR SELECT USING (true);
CREATE POLICY "Public read access" ON testimonials FOR SELECT USING (true);

-- Admin write access (authenticated users only)
CREATE POLICY "Admin full access" ON projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON tech_stack FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON hero_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON about_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON changelog_entries FOR ALL USING (auth.role() = 'authenticated');

-- Indexes for performance
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_order ON projects("order");
CREATE INDEX idx_tech_stack_category ON tech_stack(category);
CREATE INDEX idx_tech_stack_order ON tech_stack("order");
CREATE INDEX idx_testimonials_order ON testimonials("order");
CREATE INDEX idx_changelog_created_at ON changelog_entries(created_at DESC);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tech_stack_updated_at BEFORE UPDATE ON tech_stack
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_hero_content_updated_at BEFORE UPDATE ON hero_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_about_content_updated_at BEFORE UPDATE ON about_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### TypeScript Interfaces

```typescript
interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  role: string;
  impact: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  gradient: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

interface TechStack {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon?: string;
  order: number;
}

interface HeroContent {
  headline: string;
  subtext: string;
  ctaText: string;
  ctaLink: string;
  image?: string;
}

interface AboutContent {
  journeyText: string;
  yearsExperience: string;
  projectsCompleted: string;
  happyClients: string;
  satisfactionRate: string;
  image?: string;
  skills: Skill[];
}

interface Skill {
  icon: string;
  title: string;
  description: string;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  order: number;
}

interface ChangelogEntry {
  id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  entity: string;
  entityId?: string;
  details: string;
  createdAt: Date;
}
```


### Validation Schemas (Zod)

```typescript
// Project validation
const projectSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  subtitle: z.string().min(1, 'Subtitle is required').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  image: z.string().url().optional(),
  role: z.string().min(1, 'Role is required'),
  impact: z.array(z.string()).min(1, 'At least one impact metric required'),
  tags: z.array(z.string()).min(1, 'At least one tag required'),
  liveUrl: z.string().url().optional().or(z.literal('')),
  githubUrl: z.string().url().optional().or(z.literal('')),
  featured: z.boolean().default(false),
  gradient: z.string().min(1, 'Gradient is required'),
});

// TechStack validation
const techStackSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.enum(['Frontend', 'Backend', 'Tools', 'Database', 'DevOps']),
  proficiency: z.number().min(1).max(100),
  icon: z.string().optional(),
});

// Hero validation
const heroSchema = z.object({
  headline: z.string().min(1, 'Headline is required').max(200),
  subtext: z.string().min(1, 'Subtext is required'),
  ctaText: z.string().min(1, 'CTA text is required'),
  ctaLink: z.string().min(1, 'CTA link is required'),
  image: z.string().url().optional(),
});

// About validation
const aboutSchema = z.object({
  journeyText: z.string().min(10, 'Journey text must be at least 10 characters'),
  yearsExperience: z.string().min(1),
  projectsCompleted: z.string().min(1),
  happyClients: z.string().min(1),
  satisfactionRate: z.string().min(1),
  image: z.string().url().optional(),
  skills: z.array(z.object({
    icon: z.string(),
    title: z.string(),
    description: z.string(),
  })),
});

// Testimonial validation
const testimonialSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  role: z.string().min(1, 'Role is required'),
  company: z.string().min(1, 'Company is required'),
  text: z.string().min(10, 'Testimonial must be at least 10 characters'),
  rating: z.number().min(1).max(5),
});
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Unauthenticated admin route protection
*For any* route under /admin, when accessed without authentication, the system should redirect to the login page
**Validates: Requirements 1.1**

### Property 2: Valid login creates session
*For any* valid admin credentials, submitting them should create a session and grant dashboard access
**Validates: Requirements 1.2**

### Property 3: Invalid login rejection
*For any* invalid credentials, login attempts should be rejected with an error message
**Validates: Requirements 1.3**

### Property 4: Authenticated access granted
*For any* admin route, when accessed with a valid session, access should be granted
**Validates: Requirements 1.4**

### Property 5: Session cleanup on logout
*For any* active session, logging out or expiration should clear the session and redirect to login
**Validates: Requirements 1.5**

### Property 6: Project creation persistence
*For any* valid project data, creating a project should save it to the database and make it retrievable
**Validates: Requirements 2.3**

### Property 7: Project edit data loading
*For any* existing project, clicking edit should load a form pre-filled with that project's current data
**Validates: Requirements 2.4**

### Property 8: Project update persistence
*For any* project and any valid update data, updating should persist changes to the database
**Validates: Requirements 2.5**

### Property 9: Project deletion
*For any* project, deleting it (after confirmation) should remove it from the database
**Validates: Requirements 2.6**

### Property 10: Project changes propagate to public view
*For any* project modification (create, update, delete), the public portfolio should reflect the changes without redeployment
**Validates: Requirements 2.7**

### Property 11: Tech stack creation persistence
*For any* valid technology data, adding it should save to the database with all required fields
**Validates: Requirements 3.2**

### Property 12: Tech stack update persistence
*For any* technology and any valid update, changes should persist to the database
**Validates: Requirements 3.3**

### Property 13: Tech stack deletion
*For any* technology, deleting it should remove it from the database after confirmation
**Validates: Requirements 3.4**

### Property 14: Tech stack changes propagate to public view
*For any* tech stack modification, the public portfolio skills section should reflect the changes
**Validates: Requirements 3.5**

### Property 15: Hero content update persistence
*For any* valid hero content update, submitting should save changes to the database
**Validates: Requirements 4.2**

### Property 16: Hero image upload and reference
*For any* valid hero image upload, the image should be stored and the hero section should reference it
**Validates: Requirements 4.3**

### Property 17: Hero changes propagate to public view
*For any* hero content modification, the public portfolio hero section should reflect the changes immediately
**Validates: Requirements 4.4**

### Property 18: About content update persistence
*For any* valid about content update, submitting should save changes to the database
**Validates: Requirements 5.2**

### Property 19: About image upload and reference
*For any* valid about image upload, the image should be stored and the about section should reference it
**Validates: Requirements 5.3**

### Property 20: About statistics update persistence
*For any* valid statistics update, the values should be saved to the database
**Validates: Requirements 5.4**

### Property 21: About changes propagate to public view
*For any* about content modification, the public portfolio about section should reflect the changes immediately
**Validates: Requirements 5.5**

### Property 22: Testimonial creation persistence
*For any* valid testimonial data, creating it should save to the database with all required fields
**Validates: Requirements 6.2**

### Property 23: Testimonial update persistence
*For any* testimonial and any valid update, changes should persist to the database
**Validates: Requirements 6.3**

### Property 24: Testimonial deletion
*For any* testimonial, deleting it should remove it from the database after confirmation
**Validates: Requirements 6.4**

### Property 25: Testimonial changes propagate to public view
*For any* testimonial modification, the public portfolio should display the updated testimonials
**Validates: Requirements 6.5**

### Property 26: Valid password change
*For any* valid password change request (correct current password, matching new passwords), the password should be updated in the database
**Validates: Requirements 7.2**

### Property 27: Invalid password change rejection
*For any* password change request with invalid current password, the change should be rejected with an error
**Validates: Requirements 7.3**

### Property 28: Email update with validation
*For any* valid email format, updating the email should save it to the database
**Validates: Requirements 7.4**

### Property 29: Changelog entry on entity creation
*For any* content entity created through the admin interface, a changelog entry should be appended with timestamp, action type, and entity details
**Validates: Requirements 8.1**

### Property 30: Changelog entry on entity update
*For any* content entity updated through the admin interface, a changelog entry should be appended documenting the modification
**Validates: Requirements 8.2**

### Property 31: Changelog entry on entity deletion
*For any* content entity deleted through the admin interface, a changelog entry should be appended recording the deletion
**Validates: Requirements 8.3**

### Property 32: Changelog chronological ordering
*For any* changelog view request, entries should be displayed in reverse chronological order (newest first)
**Validates: Requirements 8.4**

### Property 33: Changelog markdown format
*For any* changelog file access, the content should follow valid markdown format with proper structure
**Validates: Requirements 8.5**

### Property 34: Admin header consistency
*For any* admin page, the header should display with logout option and current user information
**Validates: Requirements 10.2**

### Property 35: Form validation errors
*For any* form submission with invalid data, validation errors should be displayed for the invalid fields
**Validates: Requirements 10.4**

### Property 36: Image upload validation
*For any* file upload, the system should validate file type and size before processing, rejecting invalid files
**Validates: Requirements 11.1**

### Property 37: Valid image storage with unique filename
*For any* valid image upload, the image should be stored with a unique filename in the designated location
**Validates: Requirements 11.2**

### Property 38: Image upload error handling
*For any* invalid image upload, a clear error message should be returned indicating the reason for failure
**Validates: Requirements 11.3**

### Property 39: Image replacement cleanup
*For any* image replacement operation, the old image file should be removed and references updated to the new image
**Validates: Requirements 11.4**

### Property 40: API authentication check
*For any* API request to admin endpoints, authentication should be validated before processing the request
**Validates: Requirements 12.2**

### Property 41: API input validation
*For any* API request with data, the input should be validated against the defined schema before processing
**Validates: Requirements 12.3**

### Property 42: API error status codes
*For any* API error condition, the response should include appropriate HTTP status codes and error messages
**Validates: Requirements 12.4**

### Property 43: Database transaction atomicity
*For any* data modification operation, the database transaction should be atomic (all changes succeed or all fail)
**Validates: Requirements 12.5**

## Error Handling

### Authentication Errors
- **Invalid Credentials**: Return 401 with clear error message
- **Session Expired**: Redirect to login with session expired message
- **Unauthorized Access**: Return 403 for authenticated but unauthorized requests
- **Missing Token**: Redirect to login for missing authentication

### Validation Errors
- **Form Validation**: Display field-level errors inline
- **API Validation**: Return 400 with detailed validation errors in response body
- **File Upload Validation**: Return 400 with specific file error (type, size, format)

### Database Errors
- **Connection Errors**: Return 503 with retry message
- **Constraint Violations**: Return 409 with conflict details
- **Not Found**: Return 404 for missing resources
- **Transaction Failures**: Rollback and return 500 with error details

### File System Errors
- **Upload Failures**: Return 500 with upload error details
- **Storage Full**: Return 507 with storage error message
- **Permission Errors**: Return 500 with permission error details

### Error Response Format
```typescript
interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>; // For validation errors
    timestamp: string;
  };
}
```

## Testing Strategy

### Unit Testing
- **API Route Handlers**: Test each endpoint with valid/invalid inputs
- **Validation Schemas**: Test Zod schemas with edge cases
- **Utility Functions**: Test changelog writing, image processing, etc.
- **Database Operations**: Test CRUD operations with mocked database
- **Authentication Logic**: Test session creation, validation, expiration

### Property-Based Testing
We will use **fast-check** (JavaScript property-based testing library) for comprehensive testing.

**Configuration**: Each property-based test should run a minimum of 100 iterations.

**Test Tagging**: Each property-based test must include a comment with this format:
```typescript
// Feature: portfolio-admin-cms, Property {number}: {property_text}
```

**Property Test Examples**:

```typescript
// Feature: portfolio-admin-cms, Property 6: Project creation persistence
test('any valid project data should persist to database', async () => {
  await fc.assert(
    fc.asyncProperty(
      projectArbitrary(), // Generator for valid project data
      async (projectData) => {
        const created = await createProject(projectData);
        const retrieved = await getProject(created.id);
        expect(retrieved).toMatchObject(projectData);
      }
    ),
    { numRuns: 100 }
  );
});

// Feature: portfolio-admin-cms, Property 29: Changelog entry on entity creation
test('any entity creation should create changelog entry', async () => {
  await fc.assert(
    fc.asyncProperty(
      fc.oneof(
        projectArbitrary(),
        techStackArbitrary(),
        testimonialArbitrary()
      ),
      async (entityData) => {
        const before = await getChangelogCount();
        await createEntity(entityData);
        const after = await getChangelogCount();
        expect(after).toBe(before + 1);
      }
    ),
    { numRuns: 100 }
  );
});

// Feature: portfolio-admin-cms, Property 36: Image upload validation
test('any invalid file should be rejected', async () => {
  await fc.assert(
    fc.asyncProperty(
      invalidFileArbitrary(), // Generator for invalid files
      async (file) => {
        await expect(uploadImage(file)).rejects.toThrow();
      }
    ),
    { numRuns: 100 }
  );
});
```

### Integration Testing
- **Authentication Flow**: Test complete login/logout cycle
- **CRUD Workflows**: Test complete create-read-update-delete flows for each entity
- **Public View Updates**: Test that admin changes reflect on public portfolio
- **Image Upload Flow**: Test complete upload, storage, and reference update
- **Changelog Integration**: Test that all CRUD operations create changelog entries

### End-to-End Testing
- **Admin Dashboard Navigation**: Test navigation between all admin sections
- **Content Management Workflows**: Test realistic content management scenarios
- **Public Portfolio Rendering**: Test that public site renders with database content
- **Authentication Protection**: Test that protected routes are inaccessible without auth

### Test Data Generators (Arbitraries)
```typescript
// Project generator
const projectArbitrary = () => fc.record({
  title: fc.string({ minLength: 1, maxLength: 100 }),
  subtitle: fc.string({ minLength: 1, maxLength: 200 }),
  description: fc.string({ minLength: 10, maxLength: 1000 }),
  role: fc.string({ minLength: 1, maxLength: 100 }),
  impact: fc.array(fc.string(), { minLength: 1, maxLength: 5 }),
  tags: fc.array(fc.string(), { minLength: 1, maxLength: 10 }),
  featured: fc.boolean(),
  gradient: fc.constantFrom(
    'from-blue-500 to-cyan-400',
    'from-red-500 to-orange-400',
    'from-purple-500 to-pink-500'
  ),
});

// Invalid file generator
const invalidFileArbitrary = () => fc.oneof(
  fc.record({ // Too large
    name: fc.string(),
    size: fc.integer({ min: 10_000_000 }), // > 10MB
    type: fc.constant('image/jpeg'),
  }),
  fc.record({ // Wrong type
    name: fc.string(),
    size: fc.integer({ min: 1, max: 5_000_000 }),
    type: fc.constantFrom('application/pdf', 'text/plain', 'video/mp4'),
  })
);
```

## Security Considerations

### Authentication Security
- Passwords hashed with bcrypt (minimum 10 rounds)
- Session tokens stored in HTTP-only cookies
- CSRF protection enabled
- Session expiration after 24 hours of inactivity
- Secure cookie flags in production (Secure, SameSite)

### Authorization
- Middleware validates session on every admin request
- API routes check authentication before processing
- Role-based access control (future enhancement)

### Input Validation
- All user inputs validated with Zod schemas
- SQL injection prevention through Prisma ORM
- XSS prevention through React's built-in escaping
- File upload restrictions (type, size, extension)

### File Upload Security
- Whitelist allowed file types (images only)
- Maximum file size limit (5MB)
- Unique filename generation to prevent overwrites
- Files stored outside public web root when possible
- Content-Type validation

### API Security
- Rate limiting on authentication endpoints
- Request size limits
- CORS configuration for production
- Error messages don't leak sensitive information

## Performance Considerations

### Database Optimization
- Indexes on frequently queried fields (id, featured, order)
- Connection pooling with Prisma
- Efficient queries (select only needed fields)
- Pagination for large datasets

### Image Optimization
- Next.js Image component for automatic optimization
- Lazy loading for images
- WebP format support
- Responsive image sizes

### Caching Strategy
- Static generation for public portfolio pages
- Revalidation on content updates
- API response caching where appropriate
- CDN caching for static assets

### Bundle Optimization
- Code splitting for admin routes
- Dynamic imports for heavy components
- Tree shaking for unused code
- Minification and compression

## Deployment Strategy

### Environment Variables
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# File Upload
MAX_FILE_SIZE="5242880" # 5MB in bytes

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Database Setup
1. Create Supabase project at https://supabase.com
2. Run SQL migrations in Supabase SQL Editor
3. Create initial admin user in Supabase Auth dashboard
4. Configure storage bucket for images
5. Set up Row Level Security policies

### Build Process
1. Install dependencies: `npm install`
2. Generate Prisma client: `npx prisma generate`
3. Build Next.js app: `npm run build`
4. Start production server: `npm start`

### Vercel Deployment
- Connect GitHub repository
- Configure environment variables
- Add PostgreSQL database (Vercel Postgres or external)
- Enable automatic deployments
- Configure custom domain

### Post-Deployment
- Run database migrations
- Create initial admin user
- Test authentication flow
- Verify public portfolio rendering
- Test admin CRUD operations
- Monitor error logs

## Future Enhancements

### Phase 2 Features
- Multiple admin users with role-based permissions
- Content versioning and rollback
- Draft/publish workflow for content
- Media library for managing all uploads
- Analytics dashboard for portfolio views
- Contact form submissions management
- Blog/articles section with CMS

### Phase 3 Features
- Multi-language support
- SEO management interface
- Social media integration
- Email notifications for contact forms
- Backup and restore functionality
- Activity audit log
- API documentation with Swagger

