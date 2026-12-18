# Dynamic Personal Portfolio Website

A dynamic, database-driven personal portfolio and 13-module Admin CMS built with **Laravel 12 + Inertia.js + React + TypeScript + Tailwind CSS + Framer Motion** and **MariaDB 11.4**.

---

## Features

- **Public Single-Page Portfolio (`/`):**
  - Creative Dark Premium theme (`#101114`, `#191B20`, `#C5F467` accent, customizable from Admin Settings).
  - Dynamic section ordering and visibility synced with header navigation.
  - Hero, About (highlights & numeric statistics), categorized Skills, Featured + filterable Projects with gallery modal, Experience timeline, Education & Certifications, validated Contact Form (honeypot + rate limit + SMTP), and Footer QR Code with high-res PNG download.
  - Server-rendered SEO (`<title>`, `<meta name="description">`, Open Graph, Twitter Card), `/sitemap.xml`, and `/robots.txt`.
- **Admin CMS (`/admin`):**
  - Session-authenticated dashboard with CSRF protection, login rate limiting, and password update.
  - Full CRUD + ordering + media upload/cleanup across Dashboard Overview, Profile (singleton + Resume PDF), Hero, About (highlights & stats), Skills & Categories, Projects & Categories (multi-image gallery), Experience, Education, Certifications, Social Links, Contact Messages inbox, Website Settings, and QR Code Management.

---

## Local Development

```bash
composer install
npm install
php artisan key:generate
php artisan migrate --seed
npm run build
php artisan serve
```

Default seeded admin credentials (change immediately after login):
- **URL:** `/admin/login`
- **Email:** `admin@portfolio.local`
- **Password:** `Admin@123456`

### Verification Commands
```bash
npm run typecheck
npm run build
php artisan test
```

---

## cPanel Deployment (Single `main` Branch — No SSH / No Node.js)

The `main` branch includes prebuilt `public/build/` assets and production `vendor/` dependencies (`composer install --no-dev --optimize-autoloader`), so cPanel can clone and run it directly without Terminal or Node.js.

### Steps to Deploy via cPanel Git™ Version Control
1. **Create MariaDB database in cPanel:**
   - Create a database and user in **MySQL Databases** and grant all privileges.
   - Ensure database collation is **`utf8mb4_unicode_ci`**.
   - Open **phpMyAdmin**, select the database, and import `database/sql/portfolio_mariadb.sql` (all tables use the `portfolio_` prefix).
2. **Clone from GitHub in cPanel:**
   - Open **cPanel -> Git™ Version Control -> Create**.
   - Enable **Clone a Repository**:
     - **Clone URL:** `https://github.com/jeganjegadeesh/myprofile.git`
     - **Repository Path:** `/home/klupjyap/repositories/myprofile`
     - **Repository Name:** `myprofile`
   - cPanel automatically checks out the `main` branch with `vendor/` and `public/build/` ready. Use **Manage -> Pull or Deploy -> Update from Remote** whenever you push updates.
3. **Point Domain Document Root:**
   - Open **cPanel -> Domains** and set your domain's **Document Root** to `/home/klupjyap/repositories/myprofile/public`.
   - In **cPanel -> File Manager**, verify `storage/` and `public/uploads/` have writable permissions (`755`).
4. **Create Production `.env`:**
   - In `/home/klupjyap/repositories/myprofile/`, copy `.env.example` to `.env`, set a generated `APP_KEY` (32-byte `base64:...`), `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://jeganjegadeesh.in`.
   - Set `DB_CONNECTION=mariadb`, `DB_PREFIX=portfolio_`, `DB_HOST=127.0.0.1`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`.
   - Configure `MAIL_MAILER=smtp` with your cPanel Email Account credentials.
5. **Log in at `https://jeganjegadeesh.in/admin/login`** and immediately update the admin password and portfolio content.
