# Modern E-Commerce Store

A high-performance e-commerce storefront built with Next.js 16 and Cosmic CMS, featuring product catalogs, collections, and a fully functional customer review system.

### Features
- **Product Showcase**: Detailed product pages with image galleries and markdown descriptions.
- **Collections**: Organized product categories for easy browsing.
- **Review System**: Read and submit reviews with star ratings (integrated directly with Cosmic).
- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **Server Components**: Optimized data fetching and SEO performance.

### 🛠️ Clone this Project
## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69a7e8e22f592b85452c969a&clone_repository=69a7eec92f592b85452c96f5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Design a content model for an e-commerce store with products, collections, and customer reviews. Can you also create frontend using Angular framework?"

### Code Generation Prompt

> "Based on the content model I created for 'Design a content model for an e-commerce store with products, collections, and customer reviews. Can you also create frontend using Angular framework?', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

## Technologies
- **Next.js 16**: App Router, Server Actions, and Server Components.
- **Cosmic SDK**: Headless CMS integration for data management.
- **Tailwind CSS**: Utility-first styling framework.
- **TypeScript**: Type safety and better developer experience.
- **Lucide React**: Modern icon set.

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/modern-ecommerce-store.git
    ```

2.  Install dependencies:
    ```bash
    bun install
    ```

3.  Set up environment variables:
    Create a `.env.local` file with your Cosmic credentials (see Environment Variables section).

4.  Run the development server:
    ```bash
    bun run dev
    ```

## Deployment
Deploy easily to Vercel or Netlify. Ensure you add the environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`) in your deployment project settings.
<!-- README_END -->