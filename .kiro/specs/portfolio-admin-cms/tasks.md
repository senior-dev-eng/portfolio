# Implementation Plan

## ⚠️ Safety-First Approach

This implementation plan is designed to build the admin CMS system **without breaking the existing portfolio**. We will:

1. **Build everything separately first** - All admin routes, API endpoints, and database integration will be built as new code
2. **Test thoroughly** - Each component will be tested independently before integration
3. **Gradual integration** - Only after the admin system is fully working will we carefully connect it to the public portfolio
4. **Keep backups** - The existing hardcoded data in components will remain as fallbacks
5. **Use feature flags** - We can toggle between database and hardcoded data during transition

## Phase 1: Build Admin System Separately (No Changes to Existing Portfolio)

- [x] 1. Set up Supabase project and database infrastructure
  - Create Supabase project at supabase.com
  - Install @supabase/supabase-js and @supabase/ssr packages
  - Create SQL migration file with all tables (projects, tech_stack, hero_content, about_content, testimonials, changelog_entries)
  - Run migrations in Supabase SQL Editor
  - Set up Row Level Security policies for public read and admin write access
  - Create Supabase client utilities (client.ts, server.ts, admin.ts)
  - _Requirements: 1.1, 1.2, 9.3_

- [x] 1.1 Write property test for database schema
  - **Property 43: Database transaction atomicity**
  - **Validates: Requirements 12.5**

- [-] 2. Implement authentication system with Supabase Auth
  - [x] 2.1 Create login page UI with form validation
    - Build login form with email and password fields
    - Implement Zod validation for login credentials
    - Add error message display
    - Integrate Supabase Auth signInWithPassword
    - _Requirements: 1.2, 1.3_

  - [x] 2.2 Create authentication utilities
    - Implement login function using Supabase Auth
    - Implement logout function
    - Create session validation helpers
    - Add auth state management
    - _Requirements: 1.2, 1.5_

  - [x] 2.3 Write property test for valid login
    - **Property 2: Valid login creates session**
    - **Validates: Requirements 1.2**

  - [x] 2.4 Write property test for invalid login
    - **Property 3: Invalid login rejection**
    - **Validates: Requirements 1.3**

  - [x] 2.5 Create authentication middleware
    - Implement middleware to protect /admin routes
    - Use Supabase Auth to validate session
    - Add redirect logic for unauthenticated users
    - Handle session refresh
    - _Requirements: 1.1, 1.4_

  - [x] 2.6 Write property test for route protection
    - **Property 1: Unauthenticated admin route protection**
    - **Validates: Requirements 1.1**

  - [x] 2.7 Write property test for authenticated access
    - **Property 4: Authenticated access granted**
    - **Validates: Requirements 1.4**

  - [ ] 2.8 Write property test for session cleanup
    - **Property 5: Session cleanup on logout**
    - **Validates: Requirements 1.5**

- [x] 3. Build admin dashboard layout and navigation
  - [ ] 3.1 Create admin layout component
    - Build AdminLayout with sidebar and header
    - Implement responsive navigation drawer for mobile
    - Add breadcrumb navigation
    - _Requirements: 10.1, 10.2_

  - [ ] 3.2 Create admin sidebar component
    - Build navigation menu with all admin sections
    - Add active state highlighting
    - Implement icons for each section
    - _Requirements: 10.1_

  - [ ] 3.3 Create admin header component
    - Display current user information
    - Add logout button
    - Implement responsive design
    - _Requirements: 10.2_

  - [ ]* 3.4 Write property test for header consistency
    - **Property 34: Admin header consistency**
    - **Validates: Requirements 10.2**

  - [ ] 3.5 Create admin dashboard overview page
    - Display summary statistics
    - Show recent changes
    - Add quick action buttons
    - _Requirements: 10.1_

- [ ] 4. Implement changelog system
  - [ ] 4.1 Create changelog utility functions
    - Implement function to append changelog entries
    - Add function to read and parse changelog
    - Ensure markdown format compliance
    - _Requirements: 8.1, 8.2, 8.3, 8.5_

  - [ ] 4.2 Create changelog API routes
    - Implement GET /api/admin/changelog endpoint
    - Implement POST /api/admin/changelog endpoint
    - Add pagination support
    - _Requirements: 8.4_

  - [ ]* 4.3 Write property test for changelog on create
    - **Property 29: Changelog entry on entity creation**
    - **Validates: Requirements 8.1**

  - [ ]* 4.4 Write property test for changelog on update
    - **Property 30: Changelog entry on entity update**
    - **Validates: Requirements 8.2**

  - [ ]* 4.5 Write property test for changelog on delete
    - **Property 31: Changelog entry on entity deletion**
    - **Validates: Requirements 8.3**

  - [ ]* 4.6 Write property test for changelog ordering
    - **Property 32: Changelog chronological ordering**
    - **Validates: Requirements 8.4**

  - [ ]* 4.7 Write property test for changelog format
    - **Property 33: Changelog markdown format**
    - **Validates: Requirements 8.5**

- [ ] 5. Implement image upload system with Supabase Storage
  - [ ] 5.1 Create Supabase Storage bucket and upload utilities
    - Create 'portfolio-images' storage bucket in Supabase
    - Set up bucket policies for authenticated uploads
    - Implement POST /api/admin/upload endpoint
    - Add file type and size validation
    - Generate unique filenames
    - Upload to Supabase Storage
    - Return public URL
    - _Requirements: 11.1, 11.2_

  - [ ] 5.2 Create ImageUpload component
    - Build drag-and-drop upload interface
    - Add image preview functionality
    - Implement progress indicator
    - Add error handling and display
    - _Requirements: 11.1, 11.3_

  - [ ]* 5.3 Write property test for image validation
    - **Property 36: Image upload validation**
    - **Validates: Requirements 11.1**

  - [ ]* 5.4 Write property test for valid image storage
    - **Property 37: Valid image storage with unique filename**
    - **Validates: Requirements 11.2**

  - [ ]* 5.5 Write property test for image upload errors
    - **Property 38: Image upload error handling**
    - **Validates: Requirements 11.3**

  - [ ]* 5.6 Write property test for image replacement
    - **Property 39: Image replacement cleanup**
    - **Validates: Requirements 11.4**

- [ ] 6. Build projects management system
  - [ ] 6.1 Create projects API routes with Supabase
    - Implement GET /api/admin/projects (list all using Supabase query)
    - Implement POST /api/admin/projects (create using Supabase insert)
    - Implement GET /api/admin/projects/[id] (get one)
    - Implement PUT /api/admin/projects/[id] (update using Supabase update)
    - Implement DELETE /api/admin/projects/[id] (delete using Supabase delete)
    - Add Zod validation for project data
    - Integrate changelog logging for all operations
    - _Requirements: 2.3, 2.5, 2.6, 12.3_

  - [ ]* 6.2 Write property test for API authentication
    - **Property 40: API authentication check**
    - **Validates: Requirements 12.2**

  - [ ]* 6.3 Write property test for API input validation
    - **Property 41: API input validation**
    - **Validates: Requirements 12.3**

  - [ ]* 6.4 Write property test for API error responses
    - **Property 42: API error status codes**
    - **Validates: Requirements 12.4**

  - [ ] 6.5 Create projects list page
    - Build DataTable component for projects
    - Display title, subtitle, featured status
    - Add edit and delete action buttons
    - Add "Create New Project" button
    - Implement sorting and filtering
    - _Requirements: 2.1_

  - [ ] 6.6 Create project form component
    - Build form with all project fields
    - Implement React Hook Form with Zod validation
    - Add image upload integration
    - Add tags and impact metrics array inputs
    - Display validation errors inline
    - _Requirements: 2.2, 10.4_

  - [ ]* 6.7 Write property test for form validation
    - **Property 35: Form validation errors**
    - **Validates: Requirements 10.4**

  - [ ] 6.8 Create new project page
    - Render project form for creation
    - Handle form submission
    - Show success/error messages
    - Redirect to projects list on success
    - _Requirements: 2.2, 2.3_

  - [ ]* 6.9 Write property test for project creation
    - **Property 6: Project creation persistence**
    - **Validates: Requirements 2.3**

  - [ ] 6.10 Create edit project page
    - Fetch project data by ID
    - Render project form with pre-filled data
    - Handle form submission for updates
    - Show success/error messages
    - _Requirements: 2.4, 2.5_

  - [ ]* 6.11 Write property test for project edit loading
    - **Property 7: Project edit data loading**
    - **Validates: Requirements 2.4**

  - [ ]* 6.12 Write property test for project updates
    - **Property 8: Project update persistence**
    - **Validates: Requirements 2.5**

  - [ ]* 6.13 Write property test for project deletion
    - **Property 9: Project deletion**
    - **Validates: Requirements 2.6**

  - [ ] 6.14 Create preview API route for projects
    - Implement GET /api/preview/projects endpoint
    - Return projects in the same format as current hardcoded data
    - Test that format matches existing Projects component expectations
    - _Requirements: 2.7_

  - [ ]* 6.15 Write property test for public view updates
    - **Property 10: Project changes propagate to public view**
    - **Validates: Requirements 2.7**

- [ ] 7. Build tech stack management system
  - [ ] 7.1 Create tech stack API routes
    - Implement GET /api/admin/techstack (list all)
    - Implement POST /api/admin/techstack (create)
    - Implement PUT /api/admin/techstack/[id] (update)
    - Implement DELETE /api/admin/techstack/[id] (delete)
    - Add Zod validation for tech stack data
    - Integrate changelog logging
    - _Requirements: 3.2, 3.3, 3.4_

  - [ ] 7.2 Create tech stack management page
    - Build interface to display technologies by category
    - Add inline editing capability
    - Implement add new technology form
    - Add delete confirmation dialog
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [ ]* 7.3 Write property test for tech stack creation
    - **Property 11: Tech stack creation persistence**
    - **Validates: Requirements 3.2**

  - [ ]* 7.4 Write property test for tech stack updates
    - **Property 12: Tech stack update persistence**
    - **Validates: Requirements 3.3**

  - [ ]* 7.5 Write property test for tech stack deletion
    - **Property 13: Tech stack deletion**
    - **Validates: Requirements 3.4**

  - [ ] 7.6 Update public Skills component to fetch from database
    - Modify Skills.tsx to fetch data from API
    - Group technologies by category
    - Display proficiency levels
    - _Requirements: 3.5_

  - [ ]* 7.7 Write property test for tech stack public view
    - **Property 14: Tech stack changes propagate to public view**
    - **Validates: Requirements 3.5**

- [ ] 8. Build hero section management
  - [ ] 8.1 Create hero content API routes
    - Implement GET /api/admin/hero (get current)
    - Implement PUT /api/admin/hero (update)
    - Add Zod validation for hero data
    - Integrate changelog logging
    - _Requirements: 4.2_

  - [ ] 8.2 Create hero editor page
    - Build form for headline, subtext, CTA text, and CTA link
    - Add image upload for hero image
    - Implement form validation
    - Add save button with loading state
    - _Requirements: 4.1, 4.2, 4.3_

  - [ ]* 8.3 Write property test for hero updates
    - **Property 15: Hero content update persistence**
    - **Validates: Requirements 4.2**

  - [ ]* 8.4 Write property test for hero image upload
    - **Property 16: Hero image upload and reference**
    - **Validates: Requirements 4.3**

  - [ ] 8.5 Update public Hero component to fetch from database
    - Modify Hero.tsx to fetch data from API
    - Display dynamic content
    - Handle image loading
    - _Requirements: 4.4_

  - [ ]* 8.6 Write property test for hero public view
    - **Property 17: Hero changes propagate to public view**
    - **Validates: Requirements 4.4**

- [ ] 9. Build about section management
  - [ ] 9.1 Create about content API routes
    - Implement GET /api/admin/about (get current)
    - Implement PUT /api/admin/about (update)
    - Add Zod validation for about data
    - Integrate changelog logging
    - _Requirements: 5.2, 5.4_

  - [ ] 9.2 Create about editor page
    - Build form for journey text
    - Add fields for statistics (years, projects, clients, satisfaction)
    - Add skills array editor
    - Add image upload for about image
    - Implement form validation
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [ ]* 9.3 Write property test for about updates
    - **Property 18: About content update persistence**
    - **Validates: Requirements 5.2**

  - [ ]* 9.4 Write property test for about image upload
    - **Property 19: About image upload and reference**
    - **Validates: Requirements 5.3**

  - [ ]* 9.5 Write property test for statistics updates
    - **Property 20: About statistics update persistence**
    - **Validates: Requirements 5.4**

  - [ ] 9.6 Update public About component to fetch from database
    - Modify About.tsx to fetch data from API
    - Display dynamic statistics
    - Render skills from database
    - Handle image loading
    - _Requirements: 5.5_

  - [ ]* 9.7 Write property test for about public view
    - **Property 21: About changes propagate to public view**
    - **Validates: Requirements 5.5**

- [ ] 10. Build testimonials management system
  - [ ] 10.1 Create testimonials API routes
    - Implement GET /api/admin/testimonials (list all)
    - Implement POST /api/admin/testimonials (create)
    - Implement PUT /api/admin/testimonials/[id] (update)
    - Implement DELETE /api/admin/testimonials/[id] (delete)
    - Add Zod validation for testimonial data
    - Integrate changelog logging
    - _Requirements: 6.2, 6.3, 6.4_

  - [ ] 10.2 Create testimonials list page
    - Build DataTable for testimonials
    - Display name, company, rating
    - Add edit and delete actions
    - Add "Create New Testimonial" button
    - _Requirements: 6.1_

  - [ ] 10.3 Create testimonial form component
    - Build form with name, role, company, text, rating fields
    - Implement validation
    - Add star rating input
    - _Requirements: 6.2, 6.3_

  - [ ]* 10.4 Write property test for testimonial creation
    - **Property 22: Testimonial creation persistence**
    - **Validates: Requirements 6.2**

  - [ ]* 10.5 Write property test for testimonial updates
    - **Property 23: Testimonial update persistence**
    - **Validates: Requirements 6.3**

  - [ ]* 10.6 Write property test for testimonial deletion
    - **Property 24: Testimonial deletion**
    - **Validates: Requirements 6.4**

  - [ ] 10.7 Update public Testimonials component to fetch from database
    - Modify Testimonials.tsx to fetch data from API
    - Display testimonials dynamically
    - Maintain existing layout and animations
    - _Requirements: 6.5_

  - [ ]* 10.8 Write property test for testimonials public view
    - **Property 25: Testimonial changes propagate to public view**
    - **Validates: Requirements 6.5**

- [ ] 11. Build admin settings page
  - [ ] 11.1 Create settings API routes
    - Implement GET /api/admin/settings (get current user)
    - Implement PUT /api/admin/settings (update user)
    - Add password change validation
    - Add email validation
    - Hash passwords with bcrypt
    - _Requirements: 7.2, 7.3, 7.4_

  - [ ] 11.2 Create settings page UI
    - Build form for email update
    - Build form for password change (current, new, confirm)
    - Add validation and error display
    - Add success confirmation messages
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [ ]* 11.3 Write property test for valid password change
    - **Property 26: Valid password change**
    - **Validates: Requirements 7.2**

  - [ ]* 11.4 Write property test for invalid password change
    - **Property 27: Invalid password change rejection**
    - **Validates: Requirements 7.3**

  - [ ]* 11.5 Write property test for email updates
    - **Property 28: Email update with validation**
    - **Validates: Requirements 7.4**

- [ ] 12. Create shared UI components
  - [ ] 12.1 Build DataTable component
    - Create generic table with sorting
    - Add pagination support
    - Implement filtering
    - Add action buttons (edit, delete)
    - Make responsive
    - _Requirements: 10.1_

  - [ ] 12.2 Build FormField component
    - Create reusable form field wrapper
    - Add label, input, and error message
    - Support different input types
    - Integrate with React Hook Form
    - _Requirements: 10.4_

  - [ ] 12.3 Build confirmation dialog component
    - Create modal for delete confirmations
    - Add customizable message
    - Include cancel and confirm buttons
    - _Requirements: 2.6, 3.4, 6.4_

  - [ ] 12.4 Build toast notification component
    - Create toast for success/error messages
    - Add auto-dismiss functionality
    - Support different types (success, error, info)
    - _Requirements: 10.3_

- [ ] 13. Initialize CHANGELOG.md file
  - Create CHANGELOG.md in project root
  - Add initial entry for project setup
  - Document the admin CMS implementation
  - _Requirements: 8.5_

- [ ] 14. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 15. Create initial admin user in Supabase
  - Create admin user in Supabase Auth dashboard
  - Document the admin user creation process
  - Optionally create seed.sql file for sample data
  - _Requirements: 1.2_

- [ ] 16. Add environment configuration
  - Create .env.example file with all required variables
  - Document environment setup in README
  - Add validation for required environment variables
  - _Requirements: 9.1_

- [ ] 17. Update public portfolio to use database
  - [ ] 17.1 Create API route for public data
    - Implement GET /api/portfolio endpoint
    - Return all public portfolio data
    - Add caching headers
    - _Requirements: 2.7, 3.5, 4.4, 5.5, 6.5_

  - [ ] 17.2 Update main page to fetch from API
    - Modify app/page.tsx to fetch portfolio data
    - Pass data to section components as props
    - Add loading states
    - Add error handling
    - _Requirements: 2.7, 3.5, 4.4, 5.5, 6.5_

- [ ] 18. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 19. Create deployment documentation
  - Document Supabase project setup
  - Document environment variables (Supabase URL and keys)
  - Document deployment steps for Vercel
  - Add troubleshooting guide
  - Document how to create admin users
  - _Requirements: 9.1_

