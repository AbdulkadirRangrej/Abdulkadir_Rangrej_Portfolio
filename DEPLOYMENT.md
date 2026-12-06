# Deployment Guide

## Deploying to Vercel (Recommended)

1. Push the `abdulkadir-portfolio` directory to a GitHub, GitLab, or Bitbucket repository.
2. Import the project in the Vercel dashboard (`Framework Preset: Next.js`).
3. Configure environment variables in Vercel Project Settings:
   - `CONTACT_WEBHOOK_URL` (optional webhook endpoint for contact form delivery)
   - `NEXT_PUBLIC_SITE_URL` (your production domain, e.g. `https://abdulkadirrangrej.com`)
4. Deploy. `vercel.json` and `next.config.mjs` automatically configure security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Permissions-Policy`).

## Deploying to Self-Hosted Node.js / Docker / VPS

```bash
npm ci
npm run build
npm run start
```

By default Next.js serves on port `3000`. Place it behind Nginx or Cloudflare Tunnel with TLS termination.

## Maintenance Checklist

- **Availability Indicator**: Update `defaultAvailabilityId` in `src/data/profile.ts` or toggle live in the UI (persisted in browser `localStorage`).
- **GitHub Repositories**: Replace placeholder repository URLs in `src/data/profile.ts` and `src/data/projects.ts` once repositories are published.
- **Contact Form Webhook**: Set `CONTACT_WEBHOOK_URL` in hosting environment variables before enabling external form forwarding.
- **Security Hygiene**: Never add corporate internal IPs, customer names, or unredacted infrastructure screenshots to `public/` or `src/data/`.
