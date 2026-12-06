# Installation & Local Development Guide

## Prerequisites

- **Node.js**: v20 LTS or newer (verified on Node.js v26.14.0 LTS)
- **npm**: v10 or newer

## 1. Install Dependencies

```bash
cd C:\Users\Admin\.gemini\antigravity\scratch\abdulkadir-portfolio
npm install
```

> **Windows PowerShell Note**: If `npm` is blocked by PowerShell script execution policy (`npm.ps1 cannot be loaded`), run `npm.cmd install` or `cmd /c npm install`.

## 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
copy .env.example .env.local
```

Variables:
- `CONTACT_WEBHOOK_URL` *(optional)*: HTTPS endpoint (such as Formspree or a secure backend webhook) for live contact form delivery. Leave blank to run in validated local response mode.
- `NEXT_PUBLIC_SITE_URL` *(optional)*: Canonical URL used for Open Graph metadata.

> Never commit `.env.local` or secret API tokens into source control.

## 3. Add Approved Static Resume PDF & Sanitized Screenshots (Optional)

- **Resume PDF**: Place your approved PDF CV at `public/resume/Abdulkadir_Rangrej_Resume.pdf` and set `resumeConfig.hasStaticPdf: true` inside `src/data/profile.ts`.
- **Project Captures**: Replace placeholder visual slots by adding sanitized, non-confidential screenshots into `public/projects/` and updating `src/data/projects.ts`.

## 4. Run Local Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## 5. Quality Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```
