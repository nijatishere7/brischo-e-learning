# Brischo

Responsive e-learning landing page with filterable courses, partner logos and scroll animations.

## Project Overview

**Brischo** is a front-end website for an online learning platform. Visitors see a hero with course search, a scrolling partner banner, course categories, a course list they can filter by topic, the benefits of live learning and student testimonials.

This project was designed and developed end-to-end, including the page layout, reusable React components, the course data model and the scroll-triggered animations.

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- Motion (scroll animations)
- React Fast Marquee
- Remix Icon

### Hosting
- Vercel

## How It Works

1. Courses, categories and testimonials come from `src/data/data.js`.
2. The course section filters the list by the selected tab (All, Coding, Design, Marketing, Popular, Recent).
3. Shared Motion variants in `src/motion/animation.js` fade and slide each section in when it enters the viewport.

## Platform Features

### Learning Content
- Hero with a course search field
- Partner logos in an infinite marquee
- Course categories overview
- Course cards with tab filtering by topic
- "Why learn live" benefits section
- Student testimonials

### Layout & Motion
- Responsive header with a mobile menu
- Reusable `Button`, `Logo` and `SearchInput` components
- `whileInView` animations on every section

## Main Pages

### Home (single page)
- Header → Hero → Brand Banner → Course Categories → Courses → Why Learn Live → Testimonials → Footer

## Quick Start

Requires **Node.js 20+**.

```powershell
npm install
npm run dev              # http://localhost:5173
```

## Author

**Nijat Allahverdiyev** — Full Stack Developer
