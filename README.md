# DRP Personal Website

Official personal portfolio and professional branding website of the
Founder and CEO of PlaytPlus Technologies Pvt. Ltd.

The website is designed to showcase professional experience,
entrepreneurial ventures, leadership, achievements, education,
technical expertise and long-term vision.

The project focuses on modern design, responsive layouts,
smooth animations, accessibility, SEO and high performance.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | UI development |
| JavaScript (JSX) | Development language |
| App Router | Routing and application architecture |
| Tailwind CSS | Styling and responsive design |
| shadcn/ui | Reusable UI components |
| Radix UI | Accessible component primitives |
| Framer Motion | Animations and interactions |
| Lucide React | Icons |
| ESLint | Code quality and linting |
| Prettier | Code formatting |
| npm | Package management |

### Project Configuration

- Router: App Router
- Language: JavaScript / JSX
- Source Directory: `src/`
- Component Library: Radix UI
- shadcn Preset: Rhea
- Icon Library: Lucide
- Import Alias: `@/*`
- Package Manager: npm

TypeScript and TSX are not used in this project.

---

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js 22 LTS or 24 LTS (latest patched release recommended)
- npm
- Git
- Visual Studio Code or Cursor

Verify your installation:

```bash
node -v
npm -v
git --version
```

### Clone the Repository

```bash
git clone <repository-url>
cd playtplus-ceo-website
```

### Install Dependencies

```bash
npm install
```

For reproducible installations using the committed lockfile:

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open the application in your browser:

http://localhost:3000

### Create Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

### Run ESLint

```bash
npm run lint
```

---

## Project Structure

The following structure should be maintained as the project grows.

```text
playtplus-ceo-website/
│
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── journey/
│   │   ├── achievements/
│   │   ├── companies/
│   │   └── media/
│   ├── documents/
│   ├── icons/
│   └── videos/
│
├── src/
│   ├── app/
│   │   ├── layout.jsx
│   │   ├── page.jsx
│   │   ├── globals.css
│   │   ├── not-found.jsx
│   │   ├── sitemap.js
│   │   ├── robots.js
│   │   └── favicon.ico
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   │   ├── navbar.jsx
│   │   │   └── footer.jsx
│   │   ├── sections/
│   │   │   ├── hero.jsx
│   │   │   ├── about.jsx
│   │   │   ├── journey.jsx
│   │   │   ├── experience.jsx
│   │   │   ├── ventures.jsx
│   │   │   ├── achievements.jsx
│   │   │   ├── education.jsx
│   │   │   ├── expertise.jsx
│   │   │   ├── vision.jsx
│   │   │   ├── media.jsx
│   │   │   └── contact.jsx
│   │   ├── animations/
│   │   └── shared/
│   │
│   ├── config/
│   │   └── site.js
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   │   └── utils.js
│   └── providers/
│
├── .github/
│   └── workflows/
├── .gitignore
├── AGENTS.md
├── components.json
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── postcss.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

### Directory Responsibilities

| Directory | Responsibility |
|---|---|
| `app/` | Routing, pages, layouts and SEO |
| `components/ui/` | shadcn UI components |
| `components/layout/` | Navigation and footer |
| `components/sections/` | Individual website sections |
| `components/animations/` | Reusable animation components |
| `components/shared/` | Common reusable components |
| `config/` | Global website configuration |
| `data/` | Static website content |
| `hooks/` | Custom React hooks |
| `lib/` | Utility and helper functions |
| `providers/` | React context providers |
| `public/` | Static assets |

Create directories and files only when required.

---

## Website Scope

The website is intended to cover the following sections:

- Hero and professional introduction
- About the founder
- Entrepreneurial journey
- Professional experience
- Companies and ventures
- Achievements and milestones
- Education and qualifications
- Technical and business expertise
- Leadership and entrepreneurial vision
- Media and public appearances
- Professional contact and social links
- Resume or professional profile download

The approved design reference and verified profile content
shall determine the final website structure.

---

## Design Reference

The initial website design is available at:

https://claude.ai/artifact/AgZVwKzQCc8SegD94qCEdD

Developers should follow the approved design reference while
maintaining the project's component architecture, responsive
behavior and performance standards.

Do not introduce unnecessary visual changes without approval.

The generated design should be implemented as reusable React
components rather than a single large JSX file.

---

## Development Standards

### File Naming Conventions

Use lowercase kebab-case for file and directory names.

| File Type | Extension | Example |
|---|---|---|
| React Components | `.jsx` | `hero-section.jsx` |
| Pages | `.jsx` | `page.jsx` |
| Layouts | `.jsx` | `layout.jsx` |
| Providers | `.jsx` | `theme-provider.jsx` |
| Custom Hooks | `.js` | `use-scroll.js` |
| Utilities | `.js` | `format-date.js` |
| Static Data | `.js` | `experience.js` |
| Configuration | `.js` / `.mjs` | `site.js` |
| Stylesheets | `.css` | `globals.css` |

React component names must use PascalCase.

Functions and variables must use camelCase.

Constants may use UPPER_SNAKE_CASE.

### Import Standards

Use the configured `@/` import alias wherever applicable.

Recommended:

```jsx
import Hero from '@/components/sections/hero';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
```

Avoid deeply nested relative imports.

```jsx
import Hero from '../../../components/sections/hero';
```

### Component Architecture

- Keep components modular and reusable.
- Each major website section must have its own component.
- Avoid unnecessary duplication of UI and business logic.
- Store static profile information in dedicated data files.
- Keep presentation and data separate wherever practical.
- Use Server Components by default.
- Use `'use client'` only where interactivity requires it.
- Avoid unnecessary global state management.
- Do not introduce dependencies without a clear requirement.

Example:

```jsx
export default function Hero() {
  return (
    <section id="hero">
      <h1>Welcome</h1>
    </section>
  );
}
```

---

## UI and Styling

The project uses Tailwind CSS and shadcn/ui.

### Styling Guidelines

- Follow the approved design system.
- Maintain consistent colors, typography and spacing.
- Use CSS variables for centralized design tokens.
- Use Tailwind utility classes wherever practical.
- Avoid unnecessary inline styles.
- Avoid hardcoded colors when design tokens are available.
- Maintain consistent border radii and shadows.
- Ensure proper visual hierarchy.
- Implement mobile-first responsive layouts.
- Maintain sufficient text and background contrast.

Global design tokens should be maintained in:

```text
src/app/globals.css
```

### shadcn/ui

Add components only when required.

```bash
npx shadcn@latest add button
```

Multiple components may be installed together:

```bash
npx shadcn@latest add card badge dialog sheet tooltip
```

The `components.json` configuration must maintain:

```json
{
  "rsc": true,
  "tsx": false
}
```

Generated React components must use JSX instead of TSX.

---

## Animation Guidelines

Framer Motion is the primary animation library.

```jsx
'use client';

import { motion } from 'framer-motion';

export default function AnimatedSection({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
```

### Animation Standards

- Use smooth and purposeful animations.
- Create reusable animation wrappers.
- Prefer transform and opacity animations.
- Avoid excessive scroll effects.
- Avoid animations that cause layout shifts.
- Maintain good performance on mobile devices.
- Respect `prefers-reduced-motion` accessibility preferences.
- Ensure important content remains accessible without animations.
- Do not introduce additional animation libraries without approval.

---

## Responsive Design

The website must support:

- Mobile devices
- Tablets
- Laptops
- Desktop monitors
- Large desktop displays

Use Tailwind CSS responsive utilities.

| Breakpoint | Minimum Width |
|---|---:|
| Default | Mobile-first |
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

Every website section must be tested across multiple screen sizes.

Horizontal overflow, overlapping content and broken navigation
are unacceptable.

---

## SEO Guidelines

SEO is a core requirement of this project.

The website should establish a clear and accurate digital
identity for the founder and his professional association
with PlaytPlus Technologies.

### SEO Requirements

- Next.js Metadata API
- Unique page titles and descriptions
- Canonical URLs
- Open Graph metadata
- Social media sharing previews
- XML sitemap
- Robots configuration
- Semantic HTML
- Person structured data
- ProfilePage structured data
- Organization association
- Verified professional social profile links
- Descriptive image alternative text
- Proper heading hierarchy
- Server-rendered indexable content
- Google Search Console integration after deployment

SEO-related configuration should be maintained in the App Router
and centralized website configuration.

Do not use fabricated achievements, qualifications, employment
details or structured data.

---

## Performance Guidelines

The website should remain lightweight, fast and accessible.

### Requirements

- Use `next/image` for image optimization.
- Use `next/font` for optimized typography.
- Prefer WebP and AVIF image formats where appropriate.
- Avoid unnecessarily large images and videos.
- Lazy-load non-critical content.
- Minimize client-side JavaScript.
- Prefer static generation wherever possible.
- Avoid unnecessary third-party scripts.
- Prevent cumulative layout shifts.
- Avoid blocking the initial page render.
- Remove unused dependencies and assets.

### Performance Targets

| Metric | Target |
|---|---:|
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility | 95+ |
| Lighthouse Best Practices | 95+ |
| Lighthouse SEO | 95+ |
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |
| Interaction to Next Paint (INP) | ≤ 200ms |

These are engineering targets, not guaranteed production scores.

---

## Accessibility

The website should aim to comply with WCAG 2.2 AA
accessibility requirements.

Developers must ensure:

- Keyboard-accessible navigation
- Visible focus indicators
- Accessible interactive components
- Descriptive alternative text
- Appropriate ARIA attributes where necessary
- Sufficient color contrast
- Semantic HTML elements
- Reduced-motion support
- Accessible forms and validation messages

Do not remove accessibility features provided by Radix UI
or shadcn/ui.

---

## Git Workflow

### Branch Structure

| Branch | Purpose |
|---|---|
| `main` | Production-ready code |
| `develop` | Development and integration |
| `feature/*` | New features |
| `fix/*` | Bug fixes |
| `refactor/*` | Code improvements |
| `docs/*` | Documentation updates |
| `chore/*` | Configuration and maintenance |

### Create a Feature Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/hero-section
```

### Commit Changes

```bash
git add .
git commit -m "feat: implement hero section"
```

### Push Changes

```bash
git push -u origin feature/hero-section
```

Create a pull request against the development branch.

Direct commits to the production branch should be avoided.

### Commit Message Standards

Follow Conventional Commits.

| Prefix | Usage |
|---|---|
| `feat:` | New functionality |
| `fix:` | Bug fixes |
| `style:` | Formatting changes |
| `refactor:` | Code restructuring |
| `perf:` | Performance improvements |
| `docs:` | Documentation |
| `chore:` | Maintenance and configuration |
| `test:` | Testing |
| `build:` | Build configuration |
| `ci:` | CI/CD configuration |

Examples:

```text
feat: implement professional journey section
feat: add responsive navigation
fix: resolve mobile layout overflow
perf: optimize hero section images
refactor: extract reusable animation components
docs: update development guidelines
chore: configure shadcn components
```

---

## Pull Request Guidelines

Every pull request should include:

- A clear and descriptive title
- Summary of implemented changes
- Related GitHub issue reference
- Screenshots for visual changes
- Mobile and desktop screenshots where applicable
- Testing details
- Known limitations or pending work

Link the corresponding GitHub issue using:

```text
Closes #12
```

Before submitting a pull request, verify:

- [ ] Code follows the project architecture.
- [ ] JSX file naming conventions are maintained.
- [ ] ESLint passes.
- [ ] Production build succeeds.
- [ ] Mobile responsiveness is verified.
- [ ] Accessibility requirements are considered.
- [ ] No unnecessary dependencies are introduced.
- [ ] No confidential information is committed.
- [ ] No unrelated changes are included.
- [ ] Related GitHub issue is linked.

---

## Environment Variables

Environment variables must be stored in:

```text
.env.local
```

An `.env.example` file should be maintained whenever
environment variables are introduced.

Example:

```env
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

Never commit actual API keys, credentials, tokens or other
confidential configuration.

Variables prefixed with `NEXT_PUBLIC_` are publicly accessible
in the browser and must not contain secrets.

---

## Security and Confidentiality

This repository contains proprietary source code and
professional branding materials.

All contributors are required to:

- Maintain confidentiality of source code and internal assets.
- Avoid sharing repository contents without authorization.
- Never commit credentials or secrets.
- Avoid uploading confidential assets to unauthorized services.
- Use trusted and maintained third-party dependencies.
- Report security issues to the project maintainer.
- Obtain approval before publishing internal information.
- Use only approved and verified personal profile information.

---

## Deployment

Before production deployment, execute:

```bash
npm ci
npm run lint
npm run build
```

Production deployments must originate from the approved
production branch.

The deployment environment, production domain, analytics
configuration and release workflow will be documented once
finalized.

---

## Project Status

Status: In Development

- [ ] Finalize project architecture
- [ ] Configure design system
- [ ] Implement reusable UI components
- [ ] Implement navigation and footer
- [ ] Implement website sections
- [ ] Integrate verified profile content
- [ ] Implement animations
- [ ] Complete responsive design
- [ ] Configure SEO and structured data
- [ ] Perform accessibility testing
- [ ] Perform performance testing
- [ ] Configure CI/CD
- [ ] Production deployment

---

## Ownership and License

Copyright © 2026 PlaytPlus Technologies Pvt. Ltd.
All rights reserved.

This project is proprietary and intended for authorized
development and maintenance only.

Unauthorized copying, modification, distribution, publication
or commercial use of this repository or its assets is
prohibited.

---

## Maintained By

PlaytPlus Technologies Pvt. Ltd.

Website: https://playtplus.com

Email: mail@playtplus.com

---

Built and maintained by the PlaytPlus Technologies development team.
