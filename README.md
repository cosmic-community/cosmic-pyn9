# Cosmic – Startup Product Website

![Cosmic Website](https://imgix.cosmicjs.com/4ef3ada0-f68c-11ee-b555-8f408784ed49-cosmic-og.png?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive startup product website built with **Next.js 16** and powered by **[Cosmic](https://www.cosmicjs.com/docs)**. Features dynamic content management for product features, pricing tiers, team members, blog posts, and customer testimonials.

## Features

- 🏠 **Dynamic Homepage** — Hero, features, pricing, team, testimonials, and blog sections
- 📝 **Blog System** — Full blog with listing page and individual post pages
- 💰 **Pricing Plans** — Comparison cards with highlighted recommended tier
- 👥 **Team Directory** — Member profiles with headshots and LinkedIn links
- ⭐ **Testimonials** — Customer quotes with star ratings
- 📱 **Fully Responsive** — Beautiful on mobile, tablet, and desktop
- 🚀 **Server-Side Rendering** — SEO-optimized with Next.js App Router
- 🎨 **Tailwind CSS** — Utility-first styling with custom design tokens

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69a5c33c4516bfffa03de4a3&clone_repository=69a5c482361119eec8727635)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a startup product website with features, pricing tiers, team members, blog posts, and customer testimonials. Additional details: Pull in the blog posts"

### Code Generation Prompt

> "Build a Next.js application for a company website called 'Cosmic'. The content is managed in Cosmic CMS with the following object types: features, pricing-tiers, team-members, blog-posts, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type. Additional context: Pull in the blog posts"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [@cosmicjs/sdk](https://www.npmjs.com/package/@cosmicjs/sdk) — Official Cosmic JavaScript SDK

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with content configured

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd cosmic-startup-website
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables in your hosting platform or `.env.local`:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

### Fetching Objects
```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all blog posts with depth for connected objects
const { objects: posts } = await cosmic.objects
  .find({ type: 'blog-posts' })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)
```

### Fetching a Single Object
```typescript
const { object: post } = await cosmic.objects
  .findOne({ type: 'blog-posts', slug: 'my-post' })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses 5 Cosmic object types:

| Object Type | Slug | Key Metafields |
|---|---|---|
| Features | `features` | description, icon, display_order |
| Pricing Tiers | `pricing-tiers` | price, billing_period, plan_features, highlighted, cta_label, display_order |
| Team Members | `team-members` | role, bio, headshot, linkedin_url |
| Blog Posts | `blog-posts` | content, featured_image, author, published_date |
| Testimonials | `testimonials` | customer_name, company, quote, avatar, rating |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Add environment variables
5. Deploy

---

Built with [Cosmic](https://www.cosmicjs.com) 🚀
<!-- README_END -->