# Abdulkadir Rangrej — IT & Cybersecurity Executive Portfolio

Production-ready Next.js 14 App Router portfolio website for **Abdulkadir Rangrej** (`IT MANAGER | IT INFRASTRUCTURE & CYBERSECURITY SPECIALIST`).

## Key Features

- **Cinematic 3D Hero (`src/components/Hero.tsx`, `src/components/DigitalGlobe.tsx`)**: Three.js interactive digital globe with glowing network hubs, animated connection arcs, orbital geometry, mouse parallax, letter-by-letter headline reveal, animated role typing sequence, editable availability indicator, and reduced-motion/WebGL fallback.
- **Interactive Technology Universe (`src/components/Skills.tsx`)**: Filterable 3D tilt cards across Network Infrastructure, Firewall & Cybersecurity, Windows Server Administration, SOC & Security Monitoring, Virtualization & Cloud, and IT Operations (without arbitrary skill percentages).
- **Executive Experience Timeline (`src/components/Experience.tsx`)**: Animated vertical timeline detailing leadership at **DC Jewellers Pvt. Ltd.** (IT HOD, 15 November 2024 – Present) and **RBZ Jewellers Ltd.** (IT Support Engineer, March 2023 – June 2024).
- **6 Featured Cybersecurity Case Studies (`src/components/ProjectGallery.tsx`, `/projects/[slug]`)**:
  1. Wazuh Enterprise SOC Platform (with Wazuh + Telegram notification workflows)
  2. AI-Assisted SOC Automation (read-only Ollama + Python + SQLite with mandatory human approval)
  3. Windows Server 2022 Security Hardening (with before/after configuration baseline table)
  4. Enterprise Network Security (Sophos NGFW, VLAN segmentation, VPN)
  5. Oracle Cloud VAPT Lab (clearly separating deployed vs. planned infrastructure)
  6. Enterprise Backup & Disaster Recovery Framework
- **Interactive SOC Command Center (`src/components/SOCDashboard.tsx`, `/soc`)**: Recharts-powered telemetry visualizations, severity & category filters, endpoint status, and firewall panel explicitly labeled **`INTERACTIVE SOC DEMONSTRATION – SIMULATED DATA`**.
- **Verified Certifications Gallery (`src/components/Certifications.tsx`, `/certifications`)**: Clearly separates Completed Certifications, Completed Training, Practical Projects, and Currently Pursuing Learning with lightbox inspection for genuine certificate files.
- **ATS-Friendly Resume & Contact (`src/components/Resume.tsx`, `src/components/Contact.tsx`)**: Clean white printable ATS resume layout, optional static PDF CV slot (`public/resume/Abdulkadir_Rangrej_Resume.pdf`), and a validated `/api/contact` backend with honeypot, timing check, and rate limiting.

## Quick Start

See [INSTALLATION.md](./INSTALLATION.md) for setup instructions and [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel/production hosting details.
