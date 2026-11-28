# Dikesh Choure – Developer Portfolio

A personal developer portfolio website for **Dikesh Choure**, a Computer Science Engineering student (Class of 2027) and aspiring Full Stack Developer based in Bhopal, Madhya Pradesh, India.

## About the Project

This portfolio presents Dikesh Choure's developer journey, technical toolkit, featured projects, live GitHub activity, education, learning focus, resume, and contact details in a dark, editorial single-page web application built with Next.js App Router and TypeScript.

All portfolio copy, links, skills, projects, and journey milestones are centralized in `lib/portfolio-data.ts` for straightforward updates.

## Portfolio Features

- **Cinematic Preloader**: Timed letter-reveal intro with `000–100%` progress counter, skip option, and reduced-motion bypass.
- **Navigation & Mobile Drawer**: Fixed header with scroll blur, auto hide/reveal on scroll, active section highlighting, and an animated full-screen navigation drawer below `1024px`.
- **Interactive 3D Hero**: Three.js scene with custom GLSL shaders and pointer/scroll-reactive particle field, paired with WebGL and `prefers-reduced-motion` fallbacks.
- **Desktop Custom Cursor & Magnetic Controls**: Dual-layer dot and ring cursor with contextual labels (`pointer-events: none`), automatically disabled on touch devices and reduced-motion setups.
- **Smooth Scrolling & Scroll Animations**: Lenis smooth scrolling synchronized with GSAP and ScrollTrigger.
- **Developer Journey & Skills**: Scroll-driven 2023–2027 timeline, category-filterable Skills matrix (`Frontend`, `Backend`, `Database`, `Programming`, `Tools`) with an active inspector, and a continuous marquee band.
- **Featured Projects & Case-Study Modal**: Interactive architectural UI previews and detail modals for **Hyper Local Event Hub**, **TractorConnect**, and **CivicConnect**.
- **GitHub & LinkedIn Sections**: Live GitHub profile and recent repositories fetched via the public GitHub REST API, plus a dedicated LinkedIn connection card.
- **Resume Section**: Server-checked availability endpoint (`/api/resume-status`) with live summary preview and direct **Download** / **View** actions for `public/resume/Dikesh-Choure-Resume.pdf`.
- **Contact & Footer**: Direct `mailto:` trigger, one-click email copy, social links, dynamic copyright year, and smooth back-to-top navigation.

## Technologies Used

- **Framework & Language**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`), `clsx`, `tailwind-merge`
- **Animation & Smooth Scroll**: GSAP (`ScrollTrigger`), Framer Motion, Lenis
- **3D & Icons**: Three.js (GLSL shaders), Lucide React
- **Fonts**: `@fontsource/syne`, `@fontsource/space-grotesk`, `@fontsource/manrope`, `@fontsource/jetbrains-mono`
- **Linting**: ESLint (`eslint-config-next`)

## Project Structure

```text
portfolio/
├── app/
│   ├── api/
│   │   └── resume-status/
│   │       └── route.ts          # Checks if public/resume PDF exists
│   ├── globals.css               # Global theme variables, fonts, cursor & overflow rules
│   ├── icon.svg                  # Custom SVG favicon
│   ├── layout.tsx                # Root layout, metadata, fonts, SmoothScroll & CustomCursor
│   └── page.tsx                  # Main portfolio page assembling all sections
├── components/
│   ├── About.tsx                 # Identity schematic, bio, and interests
│   ├── Achievements.tsx          # Milestones & activities (data-driven)
│   ├── Contact.tsx               # Email, copy-email, GitHub, and LinkedIn actions
│   ├── CustomCursor.tsx          # Desktop dual-layer cursor
│   ├── Education.tsx             # B.Tech CSE academic details
│   ├── Footer.tsx                # Navigation, socials, wordmark, back-to-top
│   ├── GitHubSection.tsx         # Live GitHub API profile & repositories showcase
│   ├── Hero.tsx                  # Main hero headline, CTAs, and social links
│   ├── HeroScene.tsx             # Three.js + GLSL shader background
│   ├── Journey.tsx               # 2023–2027 developer timeline
│   ├── Learning.tsx              # Currently learning topics list
│   ├── LinkedInSection.tsx       # LinkedIn networking section
│   ├── MagneticButton.tsx        # GSAP magnetic hover button/link wrapper
│   ├── MobileMenu.tsx            # Animated mobile & tablet navigation drawer
│   ├── Navbar.tsx                # Fixed navigation bar
│   ├── Preloader.tsx             # Intro curtain reveal
│   ├── ProjectCard.tsx           # Individual project showcase layout
│   ├── ProjectModal.tsx          # Project detail dialog
│   ├── Projects.tsx              # Featured projects section
│   ├── ProjectVisual.tsx         # Interactive UI previews per project
│   ├── ResumeSection.tsx         # Resume preview, view, and download section
│   ├── Skills.tsx                # Filterable skills playground & inspector
│   └── SmoothScrollProvider.tsx  # Lenis + GSAP ScrollTrigger integration
├── hooks/
│   └── useGsap.ts                # React-safe GSAP context hook
├── lib/
│   ├── animations.ts             # GSAP registration and reduced-motion helper
│   ├── portfolio-data.ts         # Centralized portfolio data and links
│   └── utils.ts                  # Class merging and URL placeholder helper
├── public/
│   ├── images/
│   ├── projects/
│   └── resume/
│       └── Dikesh-Choure-Resume.pdf
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation & Local Development

1. Clone the repository:

   ```bash
   git clone https://github.com/Dikesh2006/<repository-name>.git
   cd portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

Defined in `package.json`:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the compiled Next.js production server |
| `npm run lint` | Runs Next.js ESLint checks |

## Responsive Design

The layout and typography are built for small mobile (`320px`), mobile (`375px`, `425px`), tablet (`768px`), small laptop (`1024px`), and desktop (`1440px`) viewports:

- Fluid `clamp()` display typography and `whitespace-nowrap` rules keep the hero name on a single line on mobile and tablet screens while preserving the two-line stacked editorial headline on `1024px+` desktops.
- `overflow-x: clip` and `min-width: 0` grid constraints prevent horizontal overflow across all breakpoints.
- Touch devices automatically disable the custom cursor and heavy desktop parallax effects, and `prefers-reduced-motion` is respected across animations.

## Contact

- **LinkedIn**: [https://www.linkedin.com/in/dikesh-choure-242b21301/](https://www.linkedin.com/in/dikesh-choure-242b21301/)
- **GitHub**: [https://github.com/Dikesh2006](https://github.com/Dikesh2006)
- **Email**: [dikeshchoure@gmail.com](mailto:dikeshchoure@gmail.com)
