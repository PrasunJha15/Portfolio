# Prasun Jha — Full-Stack Engineer Portfolio

Personal developer portfolio showcasing freelance client builds, full-stack team projects, Smart India Hackathon 2026 leadership, technical stack, certifications, and case studies.

**Live Site:** [https://prasunjha.vercel.app](https://prasunjha.vercel.app)

![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## Highlights

- **Sticky Profile Sidebar & Bento Hero** — Viewport-adaptive sticky profile card with instant email copy, direct contact triggers, KPI summary, and domain focus pillars (`Full-Stack Web, React & Supabase` and `UI/UX Systems, GIS & Image Processing`).
- **Interactive Case Studies** — Clickable project cards (`CaseStudyModal`) detailing problem statements, architecture process, solution highlights, and deliverables.
- **Light & Dark Theme Switcher** — Clean persistent theme toggle in the top navigation bar.
- **Experience, Education, Stack & Certifications** — Filterable technical skill matrix, internship and SIH leadership timeline, academic track, and verified Coursera / LinkedIn Learning credentials.
- **SEO & Edge Deployment Ready** — Open Graph, Twitter cards, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, SPA rewrites, and immutable asset cache headers via `vercel.json`.

---

## Featured Projects

| # | Project | Category | Key Stack |
| --- | --- | --- | --- |
| 01 | **Counselling Psychologist Platform** | Freelance | React, Vite, TypeScript, Supabase, Vercel, Paytm |
| 02 | **Perfume Brand Website** | Freelance | Vercel, Supabase, Resend, React |
| 03 | **ExpenseTracker — MERN Stack** | Team Project | MongoDB, Express.js, React, Node.js, REST APIs |
| 04 | **BhuSetu — GIS Land Governance DPI** *(SIH 2026 PS 26014)* | Hackathon | GIS Systems, Digital Public Infrastructure |
| 05 | **Image Upscaling using MATLAB** | Team Project | MATLAB, Image Processing, Technical Reporting |

---

## Tech Stack

- **Framework & Language:** React `19.2`, TypeScript `~5.8`, Vite `7`
- **Styling & Motion:** Tailwind CSS `v4` (`@tailwindcss/vite`), Framer Motion `12`
- **Icons & Fonts:** Lucide React, Inter, Plus Jakarta Sans, JetBrains Mono
- **Hosting:** Vercel

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── prasun.jpg          # Profile portrait
│   ├── robots.txt          # Crawler rules + sitemap pointer
│   └── sitemap.xml         # Canonical sitemap
├── src/
│   ├── components/
│   │   ├── CaseStudyModal.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── StickyProfileCard.tsx
│   │   └── TopNav.tsx
│   ├── data/
│   │   └── portfolio.ts    # Profile, projects, experience, education, skills, certifications
│   ├── editions/
│   │   └── MainEdition.tsx # Main single-page layout & contact section
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html              # SEO, Open Graph, JSON-LD schema
├── package.json
├── tsconfig.json
├── vercel.json             # SPA rewrites & security/cache headers
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js `18+` (tested with Node `20+`) and `npm`

### Local Development

```bash
git clone https://github.com/PrasunJha15/portfolio.git
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Contact

- **Name:** Prasun Jha — B.E. CSE (5th Semester), Chandigarh University
- **Location:** Chandigarh, Punjab, India
- **Email:** [prasoonjha15@gmail.com](mailto:prasoonjha15@gmail.com)
- **Portfolio:** [https://prasunjha.vercel.app](https://prasunjha.vercel.app)

---

## License

Licensed under the [MIT License](LICENSE).
