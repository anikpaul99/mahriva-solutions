<div align="center">

# Mahriva Solutions Limited

**Intelligent Solutions. Limitless Possibilities.**

The official corporate website for Mahriva Solutions Limited — a modern, high-performance single-page application showcasing AI-powered software development, enterprise platforms, and digital transformation services.

[![Next.js](https://img.shields.io/badge/Next.js-16.3.1-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)](#license)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Sections & Features](#sections--features)
- [Getting Started](#getting-started)
- [Development](#development)
- [Content Management](#content-management)
- [SEO & Performance](#seo--performance)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This repository contains the source code for the **Mahriva Solutions Limited** corporate website — a statically generated, single-page application built with Next.js 16 and React 19. The site is designed to communicate the company's brand identity, service offerings, and technical capabilities to prospective clients and stakeholders.

### Key Highlights

- **Static Generation** — Fully pre-rendered at build time for sub-second page loads
- **Content-Driven Architecture** — All copy, services, and project data are managed through typed content modules
- **Motion Design** — Scroll-triggered reveal animations powered by Framer Motion with `prefers-reduced-motion` support
- **Accessibility** — Semantic HTML, ARIA attributes, focus-visible rings, and reduced-motion fallbacks
- **SEO-Optimized** — Meta tags, Open Graph, structured data (JSON-LD), sitemap, and robots.txt

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| **Framework** | Next.js (App Router, Turbopack) | 16.3.1 |
| **UI Library** | React | 19.2.8 |
| **Language** | TypeScript | 5.x |
| **Styling** | Tailwind CSS (CSS-first v4) | 4.x |
| **Animations** | Framer Motion | 13.x |
| **Icons** | Lucide React | 1.31+ |
| **Utilities** | clsx, tailwind-merge | latest |
| **Linting** | ESLint (Next.js config) | 9.x |
| **Package Manager** | npm | — |

---

## Architecture

The application follows a **feature-sliced** architecture that cleanly separates concerns:

```
┌─────────────────────────────────────────────┐
│                 App Layer                    │
│  layout.tsx · page.tsx · globals.css         │
│  (routing, metadata, global styles)         │
├─────────────────────────────────────────────┤
│              Features Layer                  │
│  hero/ · about/ · services/ · projects/     │
│  contact/ · faq/ · testimonials/ ...        │
│  (self-contained section components)        │
├─────────────────────────────────────────────┤
│             Components Layer                 │
│  ui/        → Design system primitives       │
│  layout/    → Header, Footer, Navigation     │
│  motion/    → Animation wrappers & variants  │
├─────────────────────────────────────────────┤
│              Content Layer                   │
│  Typed data modules (nav, services, SEO…)   │
│  (single source of truth for all copy)      │
├─────────────────────────────────────────────┤
│            Foundation Layer                  │
│  types/ · hooks/ · lib/                      │
│  (shared types, utilities, constants)       │
└─────────────────────────────────────────────┘
```

### Design Principles

1. **Content / Presentation separation** — All text, data, and configuration live in `src/content/`. Components import what they need and render it. To change copy, touch only the content layer.
2. **Feature isolation** — Each page section is a self-contained feature module. Features don't import from each other.
3. **Composable UI primitives** — Shared components (`Button`, `Section`, `Container`, `Card`, etc.) enforce design consistency across all features.
4. **Type safety** — Every content structure has a corresponding TypeScript interface in `src/types/content.ts`.

---

## Project Structure

```
mahriva-solutions/
├── public/
│   └── images/
│       ├── logo/                  # Brand assets (JPG + SVG)
│       ├── hero-abstract.jpg      # Hero section visual
│       └── ai-neural-visual.jpg   # AI capabilities visual
│
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── layout.tsx             # Root layout (fonts, metadata, JSON-LD)
│   │   ├── page.tsx               # Home page (composes all sections)
│   │   ├── globals.css            # Design tokens + base styles
│   │   ├── icon.jpg               # Favicon (auto-detected by Next.js)
│   │   ├── manifest.ts            # PWA web manifest
│   │   ├── sitemap.ts             # Dynamic sitemap generation
│   │   ├── robots.ts              # Robots.txt generation
│   │   ├── loading.tsx            # Suspense loading state
│   │   └── not-found.tsx          # 404 page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header/            # Sticky header, nav dropdowns, mobile menu
│   │   │   └── footer/            # Site footer with contact info
│   │   ├── motion/
│   │   │   ├── reveal.tsx         # Scroll-triggered reveal wrapper
│   │   │   ├── stagger-group.tsx  # Staggered children animation
│   │   │   └── variants.ts       # Shared Framer Motion variants
│   │   └── ui/                    # Design system primitives
│   │       ├── button.tsx         # Polymorphic button (a | button)
│   │       ├── section.tsx        # Semantic section wrapper
│   │       ├── container.tsx      # Max-width container
│   │       ├── card.tsx           # Content card
│   │       ├── accordion.tsx      # Expandable FAQ accordion
│   │       ├── modal.tsx          # Accessible modal dialog
│   │       ├── marquee.tsx        # Infinite scroll marquee
│   │       ├── badge.tsx          # Tag/category badge
│   │       ├── icon-tile.tsx      # Icon container with background
│   │       ├── section-heading.tsx # Eyebrow + title pattern
│   │       ├── stat.tsx           # Animated stat counter
│   │       └── index.ts          # Barrel export
│   │
│   ├── content/                   # Typed content modules
│   │   ├── site-config.ts         # Company info (name, email, address)
│   │   ├── seo.ts                 # Default SEO metadata
│   │   ├── nav.ts                 # Navigation structure
│   │   ├── hero.ts                # Hero section copy
│   │   ├── about.ts               # About section + stats + pillars
│   │   ├── ecosystem.ts           # Technology ecosystem nodes
│   │   ├── services.ts            # 15 service offerings
│   │   ├── projects.ts            # Project portfolio with filters
│   │   ├── industries.ts          # Target industries
│   │   ├── process.ts             # Development process steps
│   │   ├── tech-stack.ts          # Technology stack pills
│   │   ├── testimonials.ts        # Client testimonials
│   │   ├── why-mahriva.ts         # Differentiators
│   │   └── faq.ts                 # Frequently asked questions
│   │
│   ├── features/                  # Section-level feature modules
│   │   ├── hero/                  # Full-viewport hero with CTA
│   │   ├── about/                 # Company overview + stats
│   │   ├── ecosystem/             # Technology ecosystem grid
│   │   ├── services/              # Service offerings grid
│   │   ├── projects/              # Filterable project showcase
│   │   ├── ai-capabilities/       # AI/ML capabilities section
│   │   ├── industries/            # Industry verticals
│   │   ├── why-mahriva/           # Differentiators section
│   │   ├── process/               # Development process timeline
│   │   ├── tech-stack/            # Tech stack marquee
│   │   ├── testimonials/          # Client reviews carousel
│   │   ├── faq/                   # Expandable FAQ accordion
│   │   ├── cta-band/              # Full-width call-to-action
│   │   └── contact/               # Contact form + company info
│   │
│   ├── hooks/                     # Custom React hooks
│   │   ├── use-scroll-direction.ts # Scroll position & direction
│   │   ├── use-reduced-motion.ts   # prefers-reduced-motion query
│   │   └── use-media-query.ts      # Generic media query hook
│   │
│   ├── lib/                       # Shared utilities
│   │   ├── constants.ts           # Section IDs, animation config
│   │   └── utils.ts               # cn() — clsx + tailwind-merge
│   │
│   └── types/
│       └── content.ts             # TypeScript interfaces for all content
│
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── package.json
└── README.md
```

---

## Design System

The design system is defined via **Tailwind CSS v4's CSS-first configuration** in [`globals.css`](src/app/globals.css). All tokens are declared inside a single `@theme` block.

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `ink-950` | `#05070D` | Primary text, hero background |
| `ink-900` | `#0A0E1A` | Footer, dark sections |
| `ink-800` | `#121729` | Card backgrounds (dark) |
| `brand-navy` | `#101B4D` | Primary brand, CTAs (scrolled) |
| `brand-blue` | `#1E3A8A` | Hover states, accents |
| `brand-teal` | `#0F766E` | Secondary accent |
| `accent-amber` | `#C8872B` | Primary CTA buttons |
| `slate-600` | `#4B5468` | Body text |
| `slate-400` | `#8A93A6` | Secondary/muted text |

### Typography

| Role | Font Family | Source |
|---|---|---|
| **Display** | Fraunces (serif) | Google Fonts |
| **Body** | Inter (sans-serif) | Google Fonts |

### Spacing & Radius

| Token | Value |
|---|---|
| `spacing-section` | `128px` |
| `spacing-section-sm` | `80px` |
| `radius-sm / md / lg / xl` | `8px / 16px / 24px / 32px` |

### Animation Tokens

All animation timings are centralized in [`constants.ts`](src/lib/constants.ts):

| Duration | Value | Usage |
|---|---|---|
| `micro` | `0.15s` | Hover effects, toggles |
| `fast` | `0.2s` | Menu transitions |
| `normal` | `0.4s` | Standard animations |
| `reveal` | `0.5s` | Scroll-triggered reveals |
| `slow` | `0.6s` | Hero entrance |
| `stagger` | `0.06s` | Delay between siblings |

---

## Sections & Features

The homepage is composed of **14 sections**, each a self-contained feature module:

| # | Section | Feature Module | Description |
|---|---|---|---|
| 1 | **Hero** | `hero/` | Full-viewport dark hero with animated badge, headline, CTAs, and abstract visual |
| 2 | **About** | `about/` | Company overview with animated stats counter and pillar cards |
| 3 | **Ecosystem** | `ecosystem/` | 8-node technology ecosystem grid with icon tiles |
| 4 | **Services** | `services/` | 15 service offerings in a responsive grid with numbered cards |
| 5 | **Projects** | `projects/` | Filterable project portfolio with category tabs and case study cards |
| 6 | **AI Capabilities** | `ai-capabilities/` | AI/ML showcase with capability chips and use-case cards |
| 7 | **Industries** | `industries/` | Target industry verticals grid |
| 8 | **Why Mahriva** | `why-mahriva/` | Key differentiators and competitive advantages |
| 9 | **Process** | `process/` | Development workflow timeline (4 steps) |
| 10 | **Tech Stack** | `tech-stack/` | Infinite-scroll tech stack marquee |
| 11 | **Testimonials** | `testimonials/` | Client review cards with star ratings |
| 12 | **FAQ** | `faq/` | Expandable accordion with smooth animations |
| 13 | **CTA Band** | `cta-band/` | Full-width call-to-action banner |
| 14 | **Contact** | `contact/` | Contact form with validation + company info sidebar |

### Header Behavior

- **Transparent** over the dark hero with white text and frosted-glass CTA
- **Scrolled** state triggers white background, dark text, and brand-navy CTA button
- **Mobile** — full-screen overlay menu with body scroll lock and smooth transitions
- **Desktop** — dropdown navigation with click-outside dismissal

---

## Getting Started

### Prerequisites

| Requirement | Minimum Version |
|---|---|
| Node.js | 18.17+ |
| npm | 9+ |

### Installation

```bash
# Clone the repository
git clone https://github.com/anikpaul99/mahriva-solutions.git
cd mahriva-solutions

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

The application starts at **[http://localhost:3000](http://localhost:3000)** with Turbopack for instant hot module replacement.

---

## Development

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Create optimized production build |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint checks |
| `npm run typecheck` | Run TypeScript type checking (no emit) |

### Code Quality

```bash
# Type check
npm run typecheck

# Lint
npm run lint

# Full validation (recommended before PRs)
npm run typecheck && npm run lint && npm run build
```

### Key Conventions

- **No inline styles** — All styling uses Tailwind CSS utility classes
- **Feature isolation** — Section components live in `src/features/<name>/` and don't cross-import
- **Content separation** — All text and data lives in `src/content/` with TypeScript interfaces
- **Barrel exports** — UI components are re-exported from `src/components/ui/index.ts`
- **Animation safety** — All motion components respect `prefers-reduced-motion` via the `useReducedMotion` hook
- **Semantic HTML** — Sections use `<section>` with `aria-labelledby`, forms have proper labels and error descriptions

---

## Content Management

All website content is managed through typed modules in the `src/content/` directory. To update any section's text, data, or configuration, edit the corresponding file.

### Quick Reference

| What to change | File to edit |
|---|---|
| Company name, email, phone, address | `content/site-config.ts` |
| Page title, meta description, OG tags | `content/seo.ts` |
| Navigation links and dropdowns | `content/nav.ts` |
| Hero headline, badge, CTA labels | `content/hero.ts` |
| About section text, stats, pillars | `content/about.ts` |
| Service offerings (add/edit/remove) | `content/services.ts` |
| Project portfolio entries | `content/projects.ts` |
| Client testimonials | `content/testimonials.ts` |
| FAQ questions and answers | `content/faq.ts` |
| Tech stack technologies | `content/tech-stack.ts` |
| Industry verticals | `content/industries.ts` |
| Development process steps | `content/process.ts` |

### Adding a New Service

```typescript
// src/content/services.ts
{
  id: 16,
  number: "16",
  title: "Blockchain Development",
  description: "Decentralized applications and smart contract development.",
  icon: Blocks, // from lucide-react
}
```

### Adding a New Project

```typescript
// src/content/projects.ts
{
  id: 21,
  number: "21",
  title: "Supply Chain Tracker",
  category: "logistics",
  categoryLabel: "Logistics",
  description: "End-to-end supply chain visibility platform.",
  tags: ["React", "Node.js", "PostgreSQL"],
}
```

All content modules are **type-safe** — TypeScript will surface errors if required fields are missing or malformed.

---

## SEO & Performance

### SEO Features

- **Meta Tags** — Title, description, and keywords via Next.js `Metadata` API
- **Open Graph** — Full OG tag support for social media sharing
- **Twitter Cards** — Summary card with large image
- **Structured Data** — JSON-LD `Organization` schema embedded in the root layout
- **Sitemap** — Auto-generated at `/sitemap.xml` via `src/app/sitemap.ts`
- **Robots.txt** — Auto-generated at `/robots.txt` via `src/app/robots.ts`
- **Web Manifest** — PWA-ready manifest at `/manifest.webmanifest`
- **Semantic HTML** — Proper heading hierarchy, landmark regions, and ARIA attributes

### Performance

- **Static Generation** — All pages pre-rendered at build time (`○ Static` output)
- **Font Optimization** — Google Fonts loaded via `next/font` with `display: swap`
- **Image Optimization** — All images served through `next/image` with automatic sizing and lazy loading
- **Turbopack** — Sub-second HMR during development
- **Code Splitting** — Automatic per-route code splitting by Next.js
- **CSS-first Tailwind** — Zero-JS Tailwind v4 configuration via `@theme` block

---

## Deployment

### Static Export (Recommended for CDN hosting)

The site is fully static and can be deployed to any CDN or static hosting provider.

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

Build and serve the static output:

```bash
npm run build
npm run start
```

### Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | `https://mahrivasolutions.com` | Canonical site URL for SEO |

---

## Contributing

### Branch Strategy

```
main          ← production-ready code
├── develop   ← integration branch
│   ├── feature/xyz
│   ├── fix/xyz
│   └── content/xyz
```

### Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add blockchain service card
fix: resolve mobile menu z-index overlap
content: update FAQ with pricing questions
style: refine hero CTA button hover state
chore: upgrade Next.js to 16.x
```

### Pre-PR Checklist

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` completes without errors
- [ ] Tested on mobile viewport (≤ 768px)
- [ ] Tested on desktop viewport (≥ 1024px)
- [ ] All animations respect `prefers-reduced-motion`
- [ ] No inline styles introduced

---

## License

This is a **proprietary** project. All rights reserved by **Mahriva Solutions Limited**.

Unauthorized copying, modification, distribution, or use of this software, in whole or in part, is strictly prohibited without express written permission from Mahriva Solutions Limited.

---

<div align="center">

**Built with precision by [Mahriva Solutions Limited](https://mahrivasolutions.com)**

*Dhaka, Bangladesh · mahrivasolutions@gmail.com · +880 1631-382236*

</div>
