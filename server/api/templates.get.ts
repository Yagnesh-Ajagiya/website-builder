// Server-side API: Get templates list
export default defineEventHandler(async () => {
  return {
    templates: [
      {
        id: 'landing-page',
        name: 'Landing Page',
        description: 'A clean, conversion-focused landing page template.',
        thumbnail: '/images/templates/landing-page.jpg',
        category: 'marketing',
        tags: ['landing', 'marketing', 'business'],
      },
      {
        id: 'portfolio',
        name: 'Portfolio',
        description: 'Showcase your work with this elegant portfolio template.',
        thumbnail: '/images/templates/portfolio.jpg',
        category: 'personal',
        tags: ['portfolio', 'creative', 'personal'],
      },
      {
        id: 'blog',
        name: 'Blog',
        description: 'A content-rich blog template with sidebar and categories.',
        thumbnail: '/images/templates/blog.jpg',
        category: 'content',
        tags: ['blog', 'content', 'articles'],
      },
      {
        id: 'ecommerce',
        name: 'E-Commerce',
        description: 'Sell your products with this full-featured store template.',
        thumbnail: '/images/templates/ecommerce.jpg',
        category: 'business',
        tags: ['store', 'ecommerce', 'products'],
      },
    ],
  }
})
