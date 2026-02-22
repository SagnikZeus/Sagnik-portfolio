# Sagnik Goswami — Portfolio

Dark, elegant, engineer-grade portfolio built with Next.js 14 (App Router), Framer Motion, Tailwind CSS, and Three.js.

## File Tree

```
sagnik-portfolio/
├── package.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    └── app/
        ├── globals.css
        ├── layout.jsx
        ├── page.jsx
        └── components/
            ├── ThreeBackground.client.jsx
            ├── Hero.client.jsx
            ├── About.client.jsx
            ├── Projects.client.jsx
            ├── ProjectCard.client.jsx
            ├── ProjectModal.client.jsx
            ├── Experience.client.jsx
            ├── Skills.client.jsx
            ├── Contact.client.jsx
            └── hooks/
                └── useInView.js
```

## Installation & Run

```bash
cd sagnik-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Vercel auto-detects Next.js — no extra configuration required. Accept all defaults.

### Option B — GitHub + Vercel Dashboard

1. Push the project to a GitHub repository.
2. Visit [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Leave all build settings at defaults.
5. Click **Deploy**.

## Tech Stack

| Layer | Library / Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| UI | React 18 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| 3D Background | Three.js r167 |
| Fonts | Syne · DM Sans · IBM Plex Mono (Google Fonts) |
