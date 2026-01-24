# Shanu Dey - Portfolio

Modern portfolio website built with Astro 5.x, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: [Astro 5.x](https://astro.build/)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v3.4+
- **Interactive Components**: React 18 (islands architecture)
- **Content Management**: Content Collections
- **Deployment**: GitHub Actions → GitHub Pages

## Features

- Dark mode with system preference detection
- Fully responsive design
- Blazing fast performance with static site generation
- Type-safe content management with Content Collections
- SEO optimized with meta tags and sitemap
- Accessible (WCAG compliant)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ShanuDey/ShanuDey.github.io.git
cd ShanuDey.github.io

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Visit http://localhost:4321
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
/
├── public/              # Static assets
│   ├── images/         # Project and certification images
│   └── favicon.ico
├── src/
│   ├── components/     # Reusable components
│   │   ├── astro/     # Astro components
│   │   └── react/     # React components
│   ├── content/       # Content collections
│   │   ├── projects/  # Project markdown files
│   │   ├── experience/# Experience entries
│   │   └── certifications/# Certifications
│   ├── data/          # Static data
│   ├── layouts/       # Page layouts
│   ├── pages/         # Routes
│   └── styles/        # Global styles
├── astro.config.mjs   # Astro configuration
└── tailwind.config.mjs# Tailwind configuration
```

## Deployment

The site is automatically deployed to GitHub Pages when changes are pushed to the `master` branch via GitHub Actions.

Live site: [https://shanudey.github.io/](https://shanudey.github.io/)

## Performance

- 90% reduction in JavaScript bundle size compared to Create React App
- Static site generation for instant page loads
- Optimized images with lazy loading
- Minimal client-side JavaScript

## License

MIT License - feel free to use this as a template for your own portfolio!

## Contact

- **Email**: shanu.dey.91@gmail.com
- **LinkedIn**: [linkedin.com/in/shanudey](https://linkedin.com/in/shanudey)
- **GitHub**: [github.com/ShanuDey](https://github.com/ShanuDey)
