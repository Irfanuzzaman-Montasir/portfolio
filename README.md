# Irfanuzzaman Montasir: Portfolio

Personal data and technology portfolio showcasing **Data Analytics & BI Dashboards** (Power BI and Excel) and **Academic Projects** (CholoSave, Green MRV Wrapper, and Bangla Dialect Normalization).

Built with React, TypeScript, Vite, Tailwind CSS v4, and Lucide icons. Static client-side architecture with zero backend, database, or paid services required.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7 (SPA with `vercel.json` fallback rewrite)
- **Icons:** Lucide React
- **Typography:** Newsreader, Inter, JetBrains Mono (Google Fonts)

## Local Development

```bash
npm install
npm run dev
```

Open the local Vite URL printed in your terminal (typically `http://localhost:5173`).

## Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

Output is written to `dist/`.

## Repository Structure

```text
├── public/
│   ├── certificates/     # Certificate previews & PDFs
│   ├── cv/               # Downloadable CV PDF
│   ├── images/           # Portrait & optimized WebP dashboard screenshots
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/       # Reusable UI, diagrams, header/footer, lightbox
│   ├── data/             # Verified profile, credentials & project content
│   ├── pages/            # Homepage + 3 flagship case study pages
│   ├── App.tsx
│   ├── index.css         # Design tokens & Tailwind v4 configuration
│   └── main.tsx
├── .env.example          # Optional future env vars (none required)
├── vercel.json           # SPA rewrites, caching & security headers
└── vite.config.ts
```

## Deploy to GitHub & Vercel (Free Hobby Plan)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/Irfanuzzaman-Montasir/<your-repo-name>.git
git push -u origin main
```

### 2. Deploy on Vercel Hobby

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project** and import your portfolio repository.
3. Vercel automatically detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. No environment variables are required.
5. Click **Deploy**. You will receive a free `*.vercel.app` subdomain immediately.

### 3. Connect a Custom Domain (Later)

1. In your Vercel project, go to **Settings → Domains**.
2. Add your custom domain and configure the DNS `A` / `CNAME` records shown by Vercel.
3. SSL is provisioned automatically on the Hobby plan.
4. *(Optional)* Update `public/sitemap.xml` and `index.html` Open Graph image URL to use your absolute domain.

## Environment Variables

No secrets or API keys are used or exposed. See `.env.example` for optional future placeholders.
