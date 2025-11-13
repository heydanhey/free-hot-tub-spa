# Free Hot Tubs

[![Netlify Status](https://api.netlify.com/api/v1/badges/91982960-9545-49a6-8e86-a13e61d93cbf/deploy-status)](https://app.netlify.com/projects/free-hot-tub/deploys)

A minimal React + TypeScript SPA scaffolded with Vite, ready for static hosting (Netlify, Vercel, GitHub Pages). Includes SPA routing redirects for Netlify.

## Requirements
- Node.js 20+ recommended (Vite 7 requires Node 20.19+).
- npm or pnpm or yarn.

## Scripts
- dev: Start local dev server
- build: Production build
- preview: Preview production build locally

## Getting started


## Deploying to Netlify
This project includes  and  to enable SPA routing.
- Publish directory:  (after 
> react-spa-vite@0.0.0 build
> tsc -b && vite build

vite v7.1.9 building for production...
transforming...
✓ 5 modules transformed.)
- Build command: 
> react-spa-vite@0.0.0 build
> tsc -b && vite build

vite v7.1.9 building for production...
transforming...
✓ 5 modules transformed.

### One-time setup
1. Create a new site on Netlify and link this repository, or drag-and-drop the  folder after building.
2. Ensure the publish directory is set to .

### CLI deploy (optional)


## Notes
- If you are on Node 18, you may see engine warnings. Upgrade to Node 20+ for best compatibility with Vite 7.
