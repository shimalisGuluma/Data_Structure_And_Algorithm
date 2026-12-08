# Shimelis — Full-Stack Developer Portfolio

A modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

It features a dark-first editorial design with an optional light/dark theme toggle, smooth scrolling, active section highlighting, an interactive project showcase, a structured technical skills grid, a service overview, an editable learning/experience timeline, a downloadable sample CV, and a validated contact form with honest Demo Mode support.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom SVG technology badges
- **API Route:** Next.js Route Handler (`POST /api/contact`)

---

## Project Structure

```text
├── public/
│   ├── cv/
│   │   └── Shimelis-FullStack-Developer-CV-Sample.pdf   # Sample CV placeholder
│   └── images/
│       ├── profile-placeholder.svg                      # Developer portrait placeholder
│       └── projects/
│           ├── blog-cms.svg
│           ├── ecommerce-platform.svg
│           ├── finance-dashboard.svg
│           └── task-manager.svg
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts    # Contact form API (Demo Mode unless env vars set)
│   │   ├── globals.css             # Tailwind v4 theme & custom utilities
│   │   ├── layout.tsx              # Fonts, SEO metadata & theme bootstrap
│   │   └── page.tsx                # Main portfolio page composition
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── JourneySection.tsx
│   │   ├── MotionPrimitives.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── TechIcons.tsx
│   │   └── ThemeProvider.tsx
│   └── data/
│       └── portfolio.ts            # Single source of truth for all editable content
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Typecheck and production build

```bash
npm run typecheck
npm run build
npm run start
```

---

## Optional: Enabling Live Contact Form Emails

By default, submitting the contact form runs in **Demo Mode** — validating inputs on both the client and `POST /api/contact` without pretending to send an email.

To enable live delivery via [Resend](https://resend.com):

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `RESEND_API_KEY` and `CONTACT_RECIPIENT_EMAIL` in `.env.local`.
3. Update the `from` sender address in `src/app/api/contact/route.ts` to match your verified domain.

---

## Placeholder Details to Replace Before Deploying

Most editable copy, links, and metadata live in **`src/data/portfolio.ts`**:

1. **Personal Identity (`SITE_CONFIG`)**
   - `name`, `initials`, `brandLabel`, `greeting`, `headline`, `intro`
   - `availabilityText` and `location`
   - `email` (`hello@shimelis-dev.example`)
   - `socials.github`, `socials.linkedin`, `socials.email`
2. **Profile Portrait (`public/images/profile-placeholder.svg`)**
   - Replace with your own photo (e.g. `public/images/profile.jpg`) and update `SITE_CONFIG.profileImage`.
3. **Downloadable CV (`public/cv/Shimelis-FullStack-Developer-CV-Sample.pdf`)**
   - Replace with your real resume PDF and update `SITE_CONFIG.cvPath` / `SITE_CONFIG.cvFileName`.
4. **About Bio (`ABOUT_CONTENT`)**
   - Customize `paragraphs` and `principles` with your personal background and goals.
5. **Projects (`PROJECTS`)**
   - Replace the 4 sample project descriptions, thumbnails (`public/images/projects/*`), `githubUrl`, and `liveDemoUrl` placeholders with your real repositories and live deployments (and remove `isPlaceholder: true` if desired).
6. **Experience & Learning Timeline (`JOURNEY_TIMELINE`)**
   - Replace the sample phases with your real education, roles, internships, and milestones.
7. **SEO Metadata (`SITE_CONFIG.seo` & `src/app/layout.tsx`)**
   - Update page title, description, and OpenGraph details for your final domain.
