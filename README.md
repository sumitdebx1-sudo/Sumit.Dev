# SUMIT.DEV Portfolio 🚀

A premium, interactive personal portfolio website designed with an Apple UI aesthetic, featuring neon-glowing gradients, smooth framer-motion micro-interactions, responsive bento grids, and automated digital agency tools.

Live Demo (Digi Up-Lift Agency): [https://digi-uplift-premium.vercel.app/](https://digi-uplift-premium.vercel.app/)  
SaaS Platform: [https://digitoolzbox.com](https://digitoolzbox.com)

---

## ✨ Key Features

- **Apple-Style Glassmorphism UI**: Harmonious radial-gradient meshes, neon shadows, frosted panels, and smooth transitions built on TailwindCSS and Framer Motion.
- **Custom Cursor System**: Desktop-only custom neon volt cursor with magnetic scaling states (for buttons, links, project nodes, etc.).
- **Interactive Timeline**: Scroll-driven glowing neon progress line mapping out education, professional career support history (Amazon, Myntra, TSECL), and founded ventures (Digi Up-Lift, DigiToolzBox).
- **Interactive Certifications Lightbox**: Fully custom modal zoom popup to showcase verified credentials (UEM, BizGurukul) in high resolution.
- **Bento Grid Layout**: Modern, clean, responsive grid layout explaining current focus areas, numerical achievements, and tech stack domains.
- **Optimized Tech Stack**: Expandable emoji tool walls detailing expertise across Web Dev, AI models (Claude, ChatGPT, Leonardo, ElevenLabs), and platforms (Hostinger, Cloudflare, Vercel).
- **SEO & Performance Optimized**: Pre-configured dynamic sitemaps, semantic HTML5, zero TypeScript warnings, and Next.js remotePatterns config.

---

## 🛠️ Tech Stack

- **Core**: Next.js 16.2.9 (App Router, Turbopack)
- **Styling**: Tailwind CSS, Vanilla CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Hosting / Deploy**: Vercel

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sumitdebx1-sudo/sumit-portfolio.git
   cd sumit-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the portfolio live.

### Build & Production Release

To build the static optimized production bundle:
```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```
SUMITFOLIO/
├── public/
│   ├── certs/                  ← Real certificate images
│   ├── favicon.svg             ← Lightning volt S icon
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── globals.css         ← Apple UI design tokens & meshes
│   │   ├── layout.tsx          ← SEO tags, favicon layout
│   │   └── page.tsx            ← Main page assembler
│   ├── components/
│   │   ├── CustomCursor.tsx    ← Volt glow cursor system
│   │   ├── Footer.tsx          ← Minimal clean footer
│   │   └── sections/
│   │       ├── Hero.tsx        ← Split landing page, circular avatar frame
│   │       ├── Certifications.tsx ← Certificate grid + interactive lightbox modal
│   │       ├── TechStack.tsx   ← Grouped tech stack cards
│   │       ├── Timeline.tsx    ← Journey progress milestones
│   │       └── ...
│   └── lib/
│       └── data.ts             ← Central portfolio data store
```

---

## 🌐 Deploy to Vercel

Deploy immediately via the Vercel CLI:
```bash
npx vercel --prod
```
Or hook your GitHub repository to your Vercel Dashboard for instant CI/CD on every push.

---

## 👤 Author

- **Sumit Deb**
- GitHub: [@sumitdebx1-sudo](https://github.com/sumitdebx1-sudo)
- Email: sumitdebx1@gmail.com
