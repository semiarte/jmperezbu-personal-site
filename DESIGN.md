# Design System Guide

## Purpose
This repository is a personal portfolio website for José Miguel Pérez. The codebase is structured as a single-page portfolio built with Next.js and Tailwind CSS, with a strong emphasis on dark mode, a tight visual rhythm, and polished interaction patterns.

The page is organized around a linear portfolio narrative:
- fixed header navigation
- hero introduction
- experience timeline
- contact section

There is also an in-place project component pattern (`ProjectCard`, `ProjectModal`, `ProjectsSection`) that suggests a featured work section, although it is not currently mounted on the home page.

## Critical Files
- `src/app/layout.tsx` - root layout, font import, page metadata, base layout and selection styling.
- `src/app/globals.css` - global CSS variables, background, scroll reveal animation styles, CSS scroll-driven animation fallback.
- `tailwind.config.js` - Tailwind content paths; no custom theme overrides.
- `src/app/page.tsx` - main page composition; imports `Header`, `Hero`, `Experience`, `Contact`, `Footer`.
- `src/content/config/site.ts` and `src/content/config/site.yaml` - site metadata and theme intent.
- `src/content/about/experience.yml` - canonical experience data source.
- `src/components/Header.tsx` - navigation and responsive header behavior.
- `src/components/Hero.tsx` - main hero content and entrance animation.
- `src/components/Experience.tsx` - experience cards built from YAML content.
- `src/components/Contact.tsx` and `src/components/ContactInformation.tsx` - contact layout and social links.
- `src/components/ProjectCard.tsx`, `src/components/ProjectModal.tsx`, `src/components/ProjectsSection.tsx` - featured project UI pattern.
- `src/components/ScrollReveal.tsx` - scroll reveal animation helper, with native scroll timeline support and IntersectionObserver fallback.
- `src/components/CursorGradient.tsx` - landing page cursor gradient effect.
- `src/types/index.ts` - declared shapes for `ProjectData`, `SkillData`, `NavigationLink`, etc.

## Visual Tokens and Palette
### Base palette
- `--navy: #0a192f` - root background.
- `--dark-navy: #0c1e36` - raised panel hover background.
- text and neutral surfaces primarily use `slate` shades from Tailwind: `text-slate-200`, `text-slate-300`, `text-slate-400`, `border-slate-700`.

### Accent colors
- `text-teal-400`, `bg-teal-400`, `border-teal-400` - primary highlight accent used in navigation, links, badges, selection color, and outline states.
- `bg-teal-900/20` - semantic badge background for period labels.
- `text-blue-600`, `bg-blue-50`, `dark:bg-blue-900/20`, `bg-blue-600`, `bg-blue-700` - project and modal action accent.
- configuration file theme values (not fully surfaced as CSS variables):
  - `primaryColor: #2563eb`
  - `secondaryColor: #1e40af`
  - `darkMode: true`

### Gradient / motion accent
- `CursorGradient.tsx` uses a soft teal/blue radial gradient:
  - rgba(20, 184, 166, 0.15)
  - rgba(20, 184, 166, 0.08)
  - rgba(2, 132, 199, 0.04)

These values point to a brand intent of cool teal and blue illumination over a deep navy foundation.

## Typography and Scale
The site uses Geist Sans via `next/font/google` and Tailwind typographic scale directly in components.

### Headline scale
- Hero heading: `text-4xl md:text-6xl lg:text-7xl`
- Section headings: `text-4xl`
- Cards and modal title: `text-2xl`, `text-3xl`
- Navigation link text: `text-lg`, `text-xl`

### Body text
- Intro and section bodies: `text-2xl`, `text-lg`, `text-sm`
- Supporting caption and badge text: `text-xs`, `text-sm`

### Line height and spacing
- Hero line heights: `leading-12`, `md:leading-16`, `lg:leading-20`
- Section padding: `py-20`, `px-8`
- Card padding: `p-6`, `md:p-8`
- Utility spacing: `gap-12`, `gap-6`, `mb-6`, `mb-12`

## Layout and Structure
### Page layout
- `src/app/page.tsx` wraps content in `min-h-screen flex flex-col bg-(--navy) text-slate-200 scroll-smooth`.
- Main content contained in `max-w-6xl mx-auto`.
- Header is fixed with responsive behavior: blurred translucent nav on scroll, full-width mobile drawer, desktop desktop links.

### Section composition
- Hero: centered intro with motion and scroll prompt.
- Experience: vertical list of cards sourced from YAML data, each card is a linked panel with company, role, period, and description.
- Contact: social callout with email link, icon buttons, and portrait image.
- Footer: small centered attribution line with a music link.

### Component patterns
- Cards: rounded containers (`rounded-md`, `rounded-2xl`), border, hover lift (`hover:-translate-y-1`, `hover:-translate-y-2`), subtle glow and accent border.
- Buttons/links: pill-shaped buttons (`rounded-full`, `rounded-lg`, `rounded-xl`), subtle scale transition on hover.
- Badges: small pill labels using `bg-*`, `text-xs`, `font-medium`, `rounded-full`.
- Images: cover thumbnails with gradient overlay and category pill.
- Modal: dialog overlay with blurred backdrop and fade/scale transitions.

## Interaction and Motion
- Hero entrance: `framer-motion` with staggered children and eased-y transitions.
- Scroll reveal: CSS and JS-driven reveal animation via `ScrollReveal`.
- Header: active section detection using scroll position, smooth scrolling behavior, and mobile drawer toggle.
- Hover states: scaling transforms, border color changes, shadow intensification.
- Cursor gradient: subtle dynamic background layer tracking pointer movement.

## Data and Native Shape
- `siteConfig` is both JS and YAML metadata; it drives navigation and author contact data.
- `experience.yml` is the canonical timeline content source, exposing a chronological work history.
- `ProjectData` types exist but project rendering is currently isolated in unused components, hinting at a modular project showcase pattern.

## Design Notes
- There is no explicit centralized design system file beyond `globals.css` and the Tailwind utility pattern.
- Visual identity is expressed through consistent dark navy backgrounds, slate neutrals, teal accents, and modern card/UI surfaces.
- The design favors a polished portfolio structure, not a generic section template: content is intentionally linear and narrative-driven.
- The product’s native shape is a personal portfolio timeline with an emphasis on experience narrative, contact, and optional featured work.

## What the Codebase Shows
- Native page structure: hero → experience → contact.
- Primary interaction concept: scroll-driven reveal and smooth anchor navigation.
- Data-driven experience section: content lives in YAML and is rendered to cards.
- A polished, dark UI with accent highlights and modest motion.
- A design intent rooted in a personal portfolio rather than a broader multi-page application.
