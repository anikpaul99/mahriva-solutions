# Mahriva Solutions Limited — Corporate Website

A premium, enterprise-grade corporate website built with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checker |

## Folder Structure

```
src/
├── app/              # Next.js App Router pages & config
├── components/
│   ├── ui/           # Reusable design-system primitives (Button, Card, Modal...)
│   ├── layout/       # Header & Footer
│   └── motion/       # Framer Motion wrappers (Reveal, StaggerGroup)
├── features/         # One folder per homepage section (self-contained)
├── content/          # Typed content data (swap for CMS later)
├── types/            # Shared TypeScript interfaces
├── lib/              # Utilities (cn helper, constants)
└── hooks/            # Custom React hooks
```

## Editing Content

All site copy lives in `src/content/*.ts` as typed constants. To update text:

1. Open the relevant file (e.g., `src/content/services.ts` for services)
2. Edit the string values
3. TypeScript will catch any shape mismatches against `src/types/content.ts`

This architecture means a future CMS (Sanity, Contentful, etc.) swap replaces these files' exports with API calls — components don't change.

## Design System

- **Colors**: Derived from the Mahriva logo — deep navy, muted teal, warm amber accent
- **Typography**: Fraunces (serif display) + Inter (body/UI)
- **Motion**: Framer Motion with centralized variants in `src/components/motion/variants.ts`
- **Icons**: lucide-react (monochrome, 1.5px stroke)

## Tech Stack

- **Next.js 15** (App Router, React Server Components)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS-first configuration)
- **Framer Motion** (animations & transitions)
- **lucide-react** (icons)
