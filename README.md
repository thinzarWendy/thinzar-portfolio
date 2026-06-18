# Thinzar Aung Win — Academic Portfolio

Professional academic portfolio website for **Thinzar Aung Win**, Lecturer in Computer Science, Senior AI Engineer, and NLP & LLM Researcher.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Theme**: next-themes (dark/light mode)
- **Icons**: react-icons
- **Deployment**: Vercel

## Project Structure

```
src/
├── app/                    # Pages (Next.js App Router)
│   ├── page.tsx            # Home
│   ├── layout.tsx          # Root layout (navbar, footer, SEO, structured data)
│   ├── sitemap.ts          # Auto-generated sitemap.xml
│   ├── globals.css         # Tailwind config, theme colors, custom utilities
│   ├── about/              # About page
│   ├── journey/            # Education + Experience timeline
│   ├── teaching/           # Teaching portfolio
│   ├── research/           # Research portfolio with publications filter
│   ├── projects/           # Projects gallery with category filter
│   ├── skills/             # Skills visualization
│   ├── awards/             # Certifications & Awards
│   └── contact/            # Contact form + profile links
├── components/
│   ├── layout/             # Navbar, Footer, ThemeToggle
│   ├── ui/                 # Reusable components (cards, filters, skill bars, timeline)
│   └── StructuredData.tsx  # JSON-LD structured data (Person, ScholarlyArticle)
├── data/                   # All content as TypeScript data files
│   ├── personal.ts         # Name, bio, tagline, social links, stats
│   ├── education.ts        # Degrees, GPAs, achievements
│   ├── experience.ts       # Work experience entries
│   ├── teaching.ts         # Courses, programs, innovations
│   ├── research.ts         # Publications, projects, collaborations
│   ├── projects.ts         # Project portfolio entries
│   ├── skills.ts           # Skills by category with proficiency
│   ├── certifications.ts   # Certifications and awards
│   ├── news.ts             # News & updates feed
│   └── navigation.ts       # Navigation links
├── lib/
│   └── types.ts            # TypeScript type definitions
└── providers/
    └── ThemeProvider.tsx    # Dark/light mode provider
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Run Production Build Locally

```bash
npm run build && npm run start
```

## How to Update Content

All content is stored in `src/data/` as TypeScript files. No CMS or database needed.

### Add a New Publication

Edit `src/data/research.ts` and add to the `publications` array:

```ts
{
  title: "Your Paper Title",
  authors: "Author1, Author2",
  venue: "Journal or Conference Name",
  year: 2026,
  type: "journal",       // "journal" or "conference"
  status: "published",   // "published", "accepted", or "under-review"
  doi: "https://doi.org/...",  // optional
}
```

### Add a New Project

Edit `src/data/projects.ts` and add to the `projects` array:

```ts
{
  title: "Project Name",
  category: "NLP",
  tags: ["NLP", "LLM"],
  role: "Principal Researcher",
  description: "Short description...",
  technologies: ["Python", "PyTorch"],
  github: "https://github.com/...",  // optional
  status: "completed",  // "completed", "ongoing", or "active"
  featured: false,       // set true to show on homepage
}
```

### Add a New News Item

Edit `src/data/news.ts` and add to the top of the `newsItems` array:

```ts
{
  title: "Your News Title",
  date: "June 2026",
  description: "Brief description.",
  type: "publication",  // "publication", "award", "role", "research", "certification"
}
```

### Update Personal Information

Edit `src/data/personal.ts` for name, title, bio, social links, and stats.

### Replace Profile Photo

Replace `public/profile.jpg` with your new photo. Keep the same filename or update references in `src/app/page.tsx` and `src/app/about/AboutContent.tsx`.

### Add Your CV

Place your CV file at `public/cv.pdf`. The download button in the navbar and hero section links to this file.

## Deploy to Vercel

### Option 1: From GitHub (Recommended)

1. Push your code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"New Project"** → Import your GitHub repository.
4. Vercel auto-detects Next.js — click **Deploy**.
5. Your site will be live at `your-project.vercel.app`.

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts to deploy.

### Custom Domain

After deployment, go to your Vercel project → **Settings** → **Domains** to add a custom domain.

## Features

- Dark/light mode toggle
- Download CV button
- Contact form (mailto-based)
- Publication filter (by year, type)
- Project gallery with category filtering
- Animated statistics counters
- Timeline view for education & experience
- Skill bars with proficiency visualization
- Responsive design (mobile, tablet, desktop)
- SEO optimized (metadata, Open Graph, Twitter cards, structured data)
- Auto-generated sitemap.xml
- Accessibility (skip link, ARIA labels, semantic HTML)
- Vercel Analytics ready

## License

This project is private. All rights reserved by Thinzar Aung Win.
