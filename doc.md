# Dynamic Personal Portfolio Website
## Project Requirements & Technical Specification

**Project:** Dynamic Personal Portfolio Website  
**Domain:** Existing custom domain (`jeganjegadeesh.in`)  
**Hosting:** Existing cPanel shared hosting (PHP 8.2, MariaDB 11.4, no Node.js runtime, no SSH/Terminal)  
**Design:** Creative Dark Premium  
**Layout:** Single-page portfolio  
**Architecture:** Dynamic content management with admin dashboard (Laravel + Inertia.js + React)  
**Status:** Ready for development

---

# 1. Project Overview

Develop a modern, responsive and dynamic personal portfolio website.

The website must not contain hardcoded personal information, project details, skills, experience or other portfolio content.

All website content must be manageable dynamically through a secure admin dashboard.

The system should allow the website owner to add, edit, update, delete, publish and manage portfolio information without modifying source code.

The website should be reusable so that its content and appearance can be customized independently.

# 2. Design Specifications

### Design direction
Creative Dark Premium.

### Color palette

| Element | Color |
|---|---|
| Background | #101114 |
| Card background | #191B20 |
| Primary accent | #C5F467 |
| Primary text | #FFFFFF |
| Secondary text | #B7BAC2 |
| Border | #303238 |

### Design characteristics
- Modern typography.
- Creative hero section.
- Subtle neon highlights.
- Smooth animations.
- Interactive project cards.
- Responsive layouts.
- Consistent spacing and typography.
- Professional visual appearance.

# 3. Website Architecture

The application consists of two main interfaces.

### A. Public Portfolio Website

A single-page website with dynamically loaded content.

Sections:

1. Hero
2. About
3. Skills
4. Projects
5. Experience
6. Education & Certifications
7. Contact
8. Footer & QR Code

Each section must support dynamic content management.

### B. Admin Dashboard

A secure dashboard to manage all portfolio content.

Dashboard modules:

1. Dashboard Overview
2. Profile Management
3. Hero Section Management
4. About Management
5. Skills Management
6. Projects Management
7. Experience Management
8. Education Management
9. Certifications Management
10. Social Links Management
11. Contact Management
12. Website Settings
13. QR Code Management

# 4. Dynamic Content Management

All portfolio information must be stored in a database or an appropriate content-management layer.

No personal information or portfolio content should be hardcoded inside UI components.

## 4.1 Profile Management

Admin should be able to manage a singleton owner profile record:

- Display name
- Professional title
- Profile image
- Short description
- Professional email (primary source of truth)
- Phone number (optional)
- Location (optional)
- Resume PDF
- Availability status

Operations:
- Create (initial setup) / Edit / Update
- Upload or replace profile image
- Upload, replace, or remove resume PDF

## 4.2 Hero Section Management

Manage:

- Main heading
- Highlighted heading
- Subtitle
- Description
- Hero image or artwork
- Primary button label and destination
- Secondary button label and destination
- Visibility of social links

Admin should be able to change hero content without changing the frontend code.

## 4.3 About Management

Manage:

- Section title
- Introduction
- Description
- About image (optional; falls back to profile image if unset)
- Highlights
- Statistics
- Section visibility

Support adding, editing, reordering, and deleting multiple highlight items and statistics dynamically.

## 4.4 Skills Management

Skills must be organized into categories.

Examples of categories:
- Mobile Development
- Backend Development
- Frontend Development
- Database
- Tools & Technologies

Each skill should support:

- Skill name
- Icon or image
- Category
- Optional proficiency level
- Display order
- Active/inactive status

Admin operations:
- Add skill
- Edit skill
- Delete skill
- Add category
- Reorder skills
- Enable/disable skills

## 4.5 Projects Management

Projects must be completely dynamic.

Each project should support:

- Project title
- Short description
- Detailed description
- Project thumbnail
- Multiple project screenshots
- Technology stack
- Project category
- GitHub URL
- Live demo URL
- Featured project status
- Display order
- Publication status

Admin operations:
- Create project
- Edit project
- Delete project
- Upload project images
- Manage project categories
- Add and remove technologies
- Mark project as featured
- Publish/unpublish
- Reorder projects

Public website behavior:
- Automatically display published projects.
- Show featured projects separately.
- Support project category filtering.
- Hide unpublished projects.
- Display project details through a dedicated details view or modal.

## 4.6 Experience Management

Each experience entry should support:

- Company name
- Job title
- Employment type
- Start date
- End date
- Currently working status
- Description
- Responsibilities
- Technologies used
- Company logo
- Display order

Support multiple experience entries.

## 4.7 Education Management

Each education entry should support:

- Institution name
- Qualification
- Field of study
- Start year
- Completion year
- Grade or CGPA (optional)
- Institution logo
- Description
- Display order
- Visibility status

Support adding, editing, reordering, and deleting multiple education entries.

## 4.8 Certifications Management

Each certification should support:

- Certification name
- Issuing organization
- Issue date
- Expiry date (optional)
- Certificate image or PDF
- Credential URL
- Description
- Display order
- Visibility status

Support adding, editing, reordering, and removing certifications dynamically.

## 4.9 Social Links Management

Admin should be able to add, edit and delete social links.

Examples:
- GitHub
- LinkedIn
- Instagram
- Facebook
- Personal blog
- Other custom links

Each entry should support:
- Platform name
- URL
- Icon
- Display order
- Visibility status

## 4.10 Contact Management

Contact section should support:

- Section heading
- Description
- Contact email (defaults to Profile email or configurable override)
- Phone number (optional; defaults to Profile phone or configurable override)
- Contact form
- Social links

Contact form fields:
- Name
- Email
- Subject
- Message

Additional functionality:
- Server and client form validation.
- Database persistence (`contact_messages`) + authenticated SMTP email submission via cPanel mail account.
- Success and error messages.
- Spam protection (honeypot field, IP rate limiting, and optional Turnstile/reCAPTCHA).
- Admin notification email and unread message counter in dashboard.

# 5. Admin Dashboard Specifications

Create a dedicated admin interface.

### Dashboard Overview

Display:
- Total projects
- Total skills
- Total experience entries
- Total education entries
- Total certifications
- Contact messages
- Published and draft content counts

### Content Management Interface

All modules should support CRUD operations:

- Create
- Read
- Update
- Delete

Additional requirements:
- Confirmation before deletion.
- Form validation.
- Image and document uploads.
- Loading and error states.
- Success notifications.
- Search and filtering where useful.
- Drag-and-drop ordering where appropriate.

### Authentication

- Secure admin login (Laravel session-based authentication).
- Password hashing (bcrypt/Argon2).
- CSRF protection and login rate limiting.
- Protected admin routes via authentication middleware.
- Session management and timeout handling.
- Logout functionality.
- Password recovery / reset flow via configured SMTP email.
- Unauthorized access prevention (public endpoints never expose drafts or contact submissions).

Only authorized administrators should be able to modify portfolio content.

# 6. Website Settings

Provide a centralized settings module.

Manage:

- Website title
- Website description
- Logo
- Favicon
- Theme accent color (with automatic or paired foreground contrast for accessible buttons/badges)
- SEO title
- SEO description
- Open Graph image
- Contact section heading & description
- Contact notification email
- Footer text
- Copyright text
- Section visibility
- Section ordering (synced with header navigation links)
- QR code destination

Changes should be reflected on the public website dynamically.

# 7. QR Code Management

The QR code must be generated from the configured public website URL.

Features:
- Automatically generate QR code.
- Display QR code in the footer.
- Download QR code as PNG.
- High-resolution output.
- Print-friendly design.
- Configurable destination URL.

The QR code must remain usable when portfolio content is updated, provided the domain remains unchanged.

# 8. UI/UX Requirements

### Public Website

- Single-page scrolling layout.
- Responsive navigation.
- Smooth scrolling.
- Scroll-triggered animations.
- Interactive cards.
- Responsive project gallery.
- Back-to-top button.
- Accessible interactions.

### Admin Dashboard

- Separate admin layout.
- Sidebar navigation.
- Dashboard overview cards.
- Responsive tables.
- Create/edit forms.
- Image upload previews.
- Confirmation dialogs.
- Search and filtering.
- Light and dark-friendly form controls where appropriate.

# 9. Responsive Design

Support:

- Desktop
- Laptop
- Tablet
- Android
- iOS

Both the public portfolio and admin dashboard must be responsive.

# 10. Technical Architecture

Verified hosting environment (cPanel):
- **PHP:** `8.2` (`ea-php82`) with `nd_pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `gd`, `bcmath`, `tokenizer`, `xml`, and `curl` enabled
- **Database:** `MariaDB 11.4` (`phpMyAdmin 5.2.3` available; server default charset is `latin1`, so database/tables must explicitly use `utf8mb4_unicode_ci`)
- **Runtime constraints:** No Node.js server runtime and no SSH/Terminal access

Selected stack (optimized for single-domain shared hosting with dynamic SSR SEO):

| Layer | Technology |
|---|---|
| Backend Framework | Laravel 11/12 (PHP 8.2) |
| Frontend Bridge | Inertia.js |
| Frontend UI | React + TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Asset Bundler | Vite (built locally via `npm run build`) |
| Database | MariaDB 11.4 (`DB_CONNECTION=mariadb`, `utf8mb4_unicode_ci`) |
| Authentication | Laravel Session Auth + CSRF + Rate Limiting |
| QR Generation | Client-side QR library (`qrcode` / `qrcode.react`) with high-res PNG export |
| Email Delivery | Authenticated SMTP (cPanel Email Account) |
| Hosting | Existing cPanel shared hosting |

Why this architecture:
- Runs entirely on PHP 8.2 + MariaDB without needing a Node.js process on the server.
- Preserves the React, TypeScript, Tailwind CSS, and Framer Motion UI experience.
- Renders dynamic SEO titles, meta descriptions, and Open Graph tags server-side in Laravel's root Blade template (`app.blade.php`).
- Eliminates cross-origin CORS and split-deployment overhead between public site, admin dashboard, and API.

# 11. Suggested Project Structure

```text
portfolio/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── PublicPortfolioController.php
│   │   │   ├── ContactController.php
│   │   │   └── Admin/
│   │   ├── Middleware/
│   │   └── Requests/
│   ├── Models/
│   └── Services/
│       └── MediaUploadService.php
├── bootstrap/
├── config/
├── database/
│   ├── migrations/
│   ├── seeders/
│   └── sql/                  # Exported schema + seed SQL for phpMyAdmin import
├── public/
│   ├── build/                # Compiled Vite assets (uploaded from local build)
│   └── uploads/              # Publicly served media (no SSH symlink needed)
├── resources/
│   ├── views/
│   │   └── app.blade.php     # Root template with dynamic SEO & Open Graph tags
│   └── js/
│       ├── app.tsx
│       ├── Components/
│       ├── Layouts/
│       ├── Pages/
│       │   ├── Home.tsx
│       │   └── Admin/
│       ├── Sections/
│       ├── Hooks/
│       └── Types/
├── routes/
│   ├── web.php
│   └── admin.php
└── tests/
```

# 12. Database Modules

All tables use the **`portfolio_`** prefix (`DB_PREFIX=portfolio_`), **`utf8mb4`** charset, and **`utf8mb4_unicode_ci`** collation, with proper foreign-key relationships, indexes, and timestamps.

| Table | Purpose |
|---|---|
| admins | Administrator accounts |
| profile | Singleton profile information & resume PDF |
| hero_sections | Hero content & CTA configuration |
| about_sections | About section content & visibility |
| about_highlights | Dynamic About highlight items (`display_order`) |
| about_statistics | Dynamic About statistics/counters (`display_order`) |
| skill_categories | Skill categories (`display_order`) |
| skills | Individual skills (`display_order`, `is_active`) |
| project_categories | Project categories for dynamic filtering |
| projects | Project information (`is_featured`, `is_published`, `display_order`) |
| project_images | Project gallery screenshots (`display_order`) |
| project_technologies | Project technology associations |
| experiences | Professional experience (`display_order`, `is_visible`) |
| experience_responsibilities | Experience bullet points (`display_order`) |
| experience_technologies | Technologies used per experience entry |
| education | Education records (`display_order`, `is_visible`) |
| certifications | Certification records (`display_order`, `is_visible`) |
| social_links | Social profiles (`display_order`, `is_visible`) |
| contact_messages | Contact form submissions (`is_read`, `ip_address`) |
| website_settings | Global website, contact section, SEO, section order/visibility & QR config |

# 13. SEO & Performance

- Server-rendered dynamic page title and meta description (`app.blade.php`).
- Server-rendered Open Graph and Twitter Card metadata.
- Dynamic `/sitemap.xml` and `/robots.txt` routes.
- Optimized images (client/server compression via PHP `gd`, WebP/PNG/JPG support).
- Lazy loading for below-the-fold sections and project gallery images.
- Semantic HTML and accessible interactive controls.
- Response/query caching for public portfolio payload (invalidated on admin updates).
- Secure file uploads stored in `public/uploads/` with strict MIME/extension allowlist (`jpg`, `png`, `webp`, `svg` sanitized, `pdf`), file-size caps, randomized filenames, and automatic cleanup of replaced/deleted files.

# 14. Development Phases

### Phase 1 – Project Foundation
- Initialize Laravel 11/12 + Inertia.js + React + TypeScript + Tailwind CSS + Framer Motion.
- Configure MariaDB connection (`DB_CONNECTION=mariadb`, `utf8mb4_unicode_ci`).
- Create database migrations and initial placeholder seeders (no hardcoded personal info in UI).
- Implement admin authentication, middleware, CSRF, and rate limiting.
- Build `MediaUploadService` targeting `public/uploads/` (no symlink dependency).
- Configure Dark Premium global theme tokens and dynamic accent color support.

### Phase 2 – Admin Dashboard
- Dashboard overview with content counts and unread messages.
- Profile management (singleton + resume upload).
- Hero and About management (highlights + statistics).
- Skills & categories management.
- Projects, categories & gallery management.
- Experience, responsibilities & technologies management.
- Education and certifications management.
- Social links & contact messages inbox.
- Website settings (SEO, section visibility/ordering, QR destination).

### Phase 3 – Public Portfolio
- Responsive navigation synced with active/ordered sections.
- Hero.
- About (highlights & statistics).
- Skills (categorized).
- Projects (featured, category filter, gallery modal).
- Experience (timeline & technologies).
- Education & Certifications.
- Contact (validated form + spam protection).
- Footer and interactive QR code (high-res PNG download).

### Phase 4 – Integration & Server SEO
- Wire Inertia shared/page props from database to all public sections.
- Server-render dynamic SEO title, description, and Open Graph tags in `app.blade.php`.
- Implement `/sitemap.xml` and `/robots.txt`.
- Configure SMTP mail notifications for contact form submissions.
- End-to-end file upload, replacement, and cleanup verification.

### Phase 5 – Testing
- Feature & CRUD tests (Laravel PHPUnit/Pest).
- Authentication, authorization, and draft-isolation testing.
- Contact form validation, rate-limit, and SMTP delivery testing.
- Responsive testing across Desktop, Laptop, Tablet, Android, and iOS.
- Security testing (file uploads, XSS, CSRF, SQL injection).
- Performance & Lighthouse SEO/accessibility audit.

### Phase 6 – Deployment (cPanel Without SSH)
- Run production builds locally (`composer install --no-dev --optimize-autoloader` and `npm run build`).
- Create database and user in cPanel with **`utf8mb4_unicode_ci`** collation.
- Export schema + initial seed SQL locally and import via **phpMyAdmin**.
- Upload application archive via cPanel **File Manager** (or FTP) and extract outside/alongside `public_html`.
- Point domain document root to the project's `public/` directory (or configure root `.htaccess`).
- Configure production `.env` (`APP_ENV=production`, `APP_DEBUG=false`, `DB_CONNECTION=mariadb`, SMTP credentials).
- Verify HTTPS/SSL, image/PDF uploads to `public/uploads/`, contact emails, QR code, and admin updates in production.

# 15. Acceptance Criteria

The project is complete when:

1. No portfolio personal information is hardcoded.
2. All content is manageable through the admin dashboard.
3. Admin can create, edit and delete portfolio entries.
4. Public website displays published content dynamically.
5. Image and document uploads work correctly.
6. Admin authentication is secure.
7. Contact form works.
8. QR code is generated from the configured URL.
9. Website works across mobile and desktop.
10. Changes in the admin dashboard are reflected on the public website.
11. Website is successfully deployed with HTTPS.

---

## Final Project Goal

Build a reusable, dynamic portfolio management system with a creative public-facing website and a secure admin dashboard.

The portfolio owner should be able to manage the complete website without changing source code or requiring developer assistance for routine content updates.