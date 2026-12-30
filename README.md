# Personal Portfolio Website (Liquid Glass Edition)

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **modular CSS**, and **Lucide icons**. Designed with an Apple Liquid Glass–inspired pastel aesthetic (lavender, powder blue, mint green, pale peach, warm white, and subtle pink) and zero fabricated personal data.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalize Your Portfolio

All personal content lives in separate editable TypeScript files under `src/data/`:

| File | What to edit |
| --- | --- |
| `src/data/profile.ts` | Your full name, monogram, headline, introduction, email, location, photo, resume path, and About Me copy |
| `src/data/education.ts` | Degrees, institutions, durations, and highlights |
| `src/data/skills.ts` | Skill groups and individual skills (no proficiency percentages) |
| `src/data/interests.ts` | Areas of interest cards |
| `src/data/projects.ts` | Add real projects with title, image, description, technologies, category, GitHub URL, and live URL |
| `src/data/content.ts` | YouTube and Instagram featured videos or upcoming series |
| `src/data/socials.ts` | YouTube, Instagram, LinkedIn, X, and GitHub profile URLs |
| `src/data/extensions.ts` | Future expansion flags and typed data arrays (blog, AI experiments, case studies, certifications, work experience, testimonials, newsletter, learning journal) |

### Replace Your Photo & Resume

1. **Photo:** Replace `public/assets/portrait.webp` with your own professional portrait (or change `photoUrl` in `src/data/profile.ts` and set `photoIsPlaceholder: false`).
2. **Resume PDF:** Replace `public/resume.pdf` with your actual PDF resume (and optionally update `resumeFileName` in `src/data/profile.ts`).
3. **SEO Metadata:** Update `[YOUR NAME]` in `index.html` (`<title>`, meta description, Open Graph, Twitter Card, and JSON-LD schema).

## Deployment

This project uses `base: './'` in `vite.config.ts` so it works seamlessly on **GitHub Pages**, **Vercel**, and **Netlify**.

- **Vercel / Netlify:** Connect the repository, set build command to `npm run build`, and publish directory to `dist`.
- **GitHub Pages:** Deploy the built `dist/` folder via GitHub Actions or `gh-pages`.
