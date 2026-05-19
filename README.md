# 🎭 QA Automation Engineer Portfolio

A modern, highly interactive personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## ✨ Features

- Dark/Light theme toggle (persistent)
- Typing animation hero with multi-tagline typewriter
- Sticky navbar with active section highlighting
- Expandable experience timeline cards
- Animated skill progress bars (scroll-triggered)
- Tabbed skill categories (Automation / API / Performance / DevOps)
- Project cards with hover effects, tech badges, GitHub links
- Contact form with client-side validation
- SVG world visit map with animated dots
- Fully responsive (mobile + desktop)
- Back to top button

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React

## 📁 Structure

```
qa-portfolio/
├── app/
│   ├── globals.css          # Design tokens & global styles
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Main page
├── components/
│   ├── layout/              # Navbar, Footer
│   ├── sections/            # Hero, Experience, Education, Skills, Projects, Contact
│   └── ui/                  # ThemeProvider, SectionWrapper
└── lib/
    ├── data.ts              # ALL portfolio content lives here
    └── utils.ts
```

## 🚀 Local Setup

```bash
cd qa-portfolio
npm install
npm run dev        # → http://localhost:3000
```

## ✏️ Customize Your Content

Edit `lib/data.ts` to update:
- `personalInfo` — name, bio, social links
- `experiences` — work history
- `education` / `certifications`
- `skillCategories` — proficiency levels (0–100)
- `projects` — your GitHub projects
- `mapVisits` — visitor location data

## ▲ Deploy to Vercel

**Option A — CLI:**
```bash
npm install -g vercel
vercel
```

**Option B — GitHub:**
1. Push to GitHub
2. Go to vercel.com → "Add New Project"
3. Import repository → Deploy (auto-detects Next.js)

## 📧 Enable Real Email (EmailJS)

```bash
npm install @emailjs/browser
```

In `ContactSection.tsx`, replace the simulated send with:
```typescript
import emailjs from '@emailjs/browser';
await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', formData, 'PUBLIC_KEY');
```

Add to `.env.local`:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```

## 📸 Real Profile Photo

Place `avatar.jpg` in `/public/` and update `HeroSection.tsx` to use `<Image src="/avatar.jpg" ... />`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Start production |
| `npm run lint` | Lint check |
