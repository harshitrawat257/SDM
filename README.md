# Harshit Lifts — Supplement E-Commerce & SEO Authority Web App

A full-stack sports nutrition & supplement web application built with **HTML, Vanilla JS, Tailwind CSS** on the frontend and **Node.js, Express, SQLite (`sql.js`)** on the backend. Ready for one-click deployment on **Render**.

## Features

- **Custom Brand Identity:** Forged obsidian + molten ember aesthetic, custom SVG logo & favicon (`public/images/logo.svg`, `favicon.svg`), generated dark-studio product visuals.
- **Full Supplement Catalog (12 Flagship Formulas):**
  - Complete **MRP**, selling price, discount %, weight, servings, serving size, flavors, full ingredients, supplement facts table, usage instructions, safety warnings, and live stock tracking.
  - Categories: Protein, Strength, Pre-Workout, Recovery, Mass Gainer, Wellness, Fat Loss.
- **Actors & Auth:**
  - **User:** Register (`Name`, `Email`, `Contact`, `Address`, `Password` stored as **SHA-1** digest per specification), Login (`Email` & `Password`), profile edit, order history, GDPR JSON export & account deletion.
  - **Admin:** Default credentials `admin@gmail.com` / `Admin@123` (configurable via `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars). Full Admin Console to manage Supplements (CRUD), publish/delete SEO Blogs, update Order statuses, view Users, and review GDPR Requests & Contact Messages.
- **Advanced SEO (Google & Bing Ready):**
  - Server-Side Rendered (SSR) HTML for every page so crawlers see complete content immediately.
  - Unique Meta Title, Meta Description, Meta Keywords, Canonical URL, `hreflang`, Open Graph (`og:*`), and Twitter Card tags per page.
  - JSON-LD Structured Data: `Organization`, `WebSite` (`SearchAction`), `BreadcrumbList`, `Product` (`Offer`, `AggregateRating`), `BlogPosting`, and `FAQPage`.
  - **6 long-form, keyword-targeted SEO blog articles** with FAQ schema & internal product links.
  - Dynamic `/sitemap.xml` auto-populated from SQLite (all pages, supplements, and blogs).
  - `/robots.txt` explicitly allowing all crawlers (`Allow: /`) + dynamic `Sitemap:` directive.
  - Dedicated legal & compliance pages: **Terms & Conditions**, **Privacy Policy**, **Cookie Policy**, **GDPR Compliance** (with live DSR request portal), and **Cookie Policy Acceptance Banner + Granular Preferences Modal** logged in SQLite.
- **UI/UX & Animations:**
  - Kinetic hero entrance, infinite brand marquee, scroll progress forge bar, IntersectionObserver staggered reveals, animated stat counters, interactive 3D card hover tilt, interactive **Protein & Supplement Stack Calculator**, slide-over Cart Drawer with free-shipping meter & coupon (`LIFTS10`), and `prefers-reduced-motion` accessibility support.

## Local Development

```bash
npm install
npm run build   # compiles minified Tailwind CSS
npm start       # starts Express + SQLite server on http://localhost:3000
```

## Deploy on Render

This repository includes `render.yaml` for instant Blueprint deployment:

1. Push this project to a GitHub/GitLab repository.
2. On [Render](https://render.com), click **New → Blueprint** and select the repo (or **New → Web Service**).
3. Render automatically reads:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/healthz`
4. Set environment variables (optional overrides):
   - `SITE_URL`: your live Render URL (e.g. `https://harshit-lifts.onrender.com`) so `canonical`, `sitemap.xml`, and `robots.txt` always use your exact public domain.
   - `ADMIN_EMAIL` (default: `admin@gmail.com`)
   - `ADMIN_PASSWORD` (default: `Admin@123` — change this in production!)
   - `DB_PATH` (attach a Render Persistent Disk and point `DB_PATH` to `/var/data/harshit-lifts.db` for persistence across deploys).

## Security Note on Password Hashing

User and admin passwords are stored using **SHA-1** digests because explicitly requested in the project specification. For real-world production stores handling live customer data, upgrading to `bcrypt` or `argon2id` with per-user salts is strongly recommended.
