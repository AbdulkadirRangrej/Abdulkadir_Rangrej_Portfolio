# Project Architecture

## Technology Stack

- **Framework**: Next.js 14 (App Router) + React 18 + TypeScript (`strict: true`)
- **Styling**: Tailwind CSS 3 + Custom Glassmorphism & Print CSS (`src/styles/globals.css`)
- **Typography**: `Space Grotesk` (display headings), `Inter` (body copy), `JetBrains Mono` (technical metadata) via `next/font/google`
- **3D & Canvas Graphics**: Three.js (`src/components/DigitalGlobe.tsx`), HTML5 Canvas network particle background (`src/components/CyberBackground.tsx`)
- **Animations**: Framer Motion (`src/components/Hero.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`, `ProjectGallery.tsx`, `Achievements.tsx`) with `prefers-reduced-motion` support
- **Data Visualization**: Recharts (`src/components/SOCDashboard.tsx`) lazy-loaded via `next/dynamic`

## Directory Layout

```
abdulkadir-portfolio/
├── public/
│   ├── certificates/   # Verified certificate images (IIT Kanpur, ICTRD, Elements of AI, Python, Eduonix)
│   ├── icons/          # SVG shield favicon
│   ├── images/         # Executive portrait (profile.jpg)
│   ├── projects/       # Optional sanitized project screenshots
│   └── resume/         # Optional approved static PDF CV
├── src/
│   ├── app/            # Multi-page App Router routes & /api/contact endpoint
│   ├── components/     # Modular UI, 3D, SOC dashboard, Resume & Contact components
│   ├── data/           # Strongly typed factual portfolio datasets
│   ├── hooks/          # useReducedMotion, useIsFinePointer, useScrollSpy
│   ├── lib/            # Validation, sanitization & class utilities
│   └── styles/         # Global CSS, glassmorphism & @media print ATS rules
├── next.config.mjs     # HTTP security headers & image settings
├── vercel.json         # Vercel deployment & header rules
└── tailwind.config.ts  # Color palette (#050816, #0B1224, #2563EB, #00D4FF, #F8FAFC, #94A3B8)
```

## Security & Performance Considerations

- **No Client-Side Secrets**: Contact submission is routed through `POST /api/contact` (`src/app/api/contact/route.ts`), which enforces input validation, sanitization, honeypot verification, submission timing checks, and in-memory IP rate limiting.
- **Lazy Loading & WebGL Guards**: `DigitalGlobe` and `SOCDashboard` are dynamically imported with `ssr: false`. `DigitalGlobe` pauses rendering via `IntersectionObserver` when scrolled off-screen and caps `devicePixelRatio` at `1.75`.
- **Accessibility**: Semantic HTML landmarks, ARIA tabs/dialogs, keyboard-friendly navigation, high-contrast typography (`#F8FAFC` on `#050816`/`#0B1224`), touch-safe cursor disabling, and reduced-motion fallbacks.
