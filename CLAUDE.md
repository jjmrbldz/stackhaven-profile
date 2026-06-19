# StackHaven Profile Website

## Overview
Marketing/profile website for StackHaven Tech — a startup that builds secure, scalable web and mobile applications for startups and enterprises.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 with CSS variables, tw-animate-css
- **UI Components:** shadcn/ui (new-york style) with Radix UI primitives
- **Animations:** Framer Motion, react-type-animation
- **Icons:** Lucide React, Tabler Icons
- **Theme:** next-themes (system/dark/light)
- **Analytics:** Vercel Analytics
- **Deployment:** Vercel

## Project Structure
```
app/
  layout.tsx          # Root layout (Inter font, ThemeProvider, Analytics)
  page.tsx            # Entry point → renders HomePage
  globals.css         # Global styles + Tailwind

components/
  pages/home-page.tsx # Main page composition (single-page site)
  layout/             # Section components:
    header/           # Navigation header
    hero/             # Hero section with animated bg + device mockups
    who-we-are/       # About section
    what-we-do/       # Services section
    projects/         # Portfolio with tabbed filtering
    stack/            # Tech stack with logo marquee
    team/             # Team members
    contact/          # Contact section
    footer/           # Footer
    mouse-follower.tsx # Custom cursor effect (desktop only)
    theme-provider.tsx # next-themes wrapper
  ui/                 # shadcn/ui primitives (button, card, carousel, tabs, etc.)

lib/utils.ts          # Utility functions (cn helper)
public/images/        # Static assets
```

## Commands
- `npm run dev` — Start dev server (port 3000)
- `npm run dev2` — Start dev server on port 1234
- `npm run build` — Production build
- `npm run lint` — Run ESLint

## Architecture Notes
- Single-page site: all sections composed in `components/pages/home-page.tsx`
- Each section has its own folder under `components/layout/` with an `index.tsx` entry point
- Uses `@/*` path alias mapping to project root
- shadcn/ui configured via `components.json` (RSC enabled, new-york style)
- Sticky sections and glow-tracer effects for visual polish

## Conventions
- Components use default exports
- Section folders contain `index.tsx` (main export) + sub-components (cards, bg, text-area, etc.)
- Tailwind classes used directly (no separate CSS modules)
- Dark mode supported via class strategy with `next-themes`
