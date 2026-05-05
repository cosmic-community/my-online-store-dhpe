# My Online Store

![App Preview](https://imgix.cosmicjs.com/b7095b80-48aa-11f1-8990-91a1b41fbf66-autopilot-photo-1578500494198-246f612d3b3d-1778003347755.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive e-commerce storefront built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🛍️ Beautiful product catalog
- 🏷️ Category pages with filtering
- 🎨 Product variants display
- ⭐ Customer reviews and ratings
- 📱 Fully responsive design
- ⚡ Server-side rendering for fast loads
- 🎨 Modern UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69fa2d4141e776d8bf6eb326&clone_repository=69fa2e2c6aa53f6b2a01a840)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, variants, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites
- Bun or Node.js 18+
- A Cosmic account

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all products with categories
const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .depth(1)
```

## Cosmic CMS Integration

This app uses Cosmic to manage products, categories, variants, and reviews. Visit the [Cosmic docs](https://www.cosmicjs.com/docs) for more info.

## Deployment

Deploy easily to Vercel or Netlify. Set environment variables for `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY`.
<!-- README_END -->