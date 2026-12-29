# michaelerikodi.com

My portfolio site, built with Vite 8 and TypeScript, with no framework. I'm building it to learn TypeScript properly.

**Live site:** [michaelerikodi.com](https://michaelerikodi.com)

🚧 It's not 100% finished yet, so expect a few things to change.

## 🛠 Set-up

You'll need [Node.js](https://nodejs.org/) 22.12 or newer.

1. Install the dependencies

   ```
   npm install
   ```

2. Start the development server

   ```
   npm run dev
   ```

## 🚀 Build and run for production

1. Check the types and generate a full static production build

   ```
   npm run build
   ```

2. Preview the build on your own computer

   ```
   npm run preview
   ```

Every push to `main` is deployed automatically by Vercel.

## 📁 Where things are

- `src/projects.ts` and `src/trips.ts` hold the content for the projects and travel sections
- `src/renderProjects.ts` and `src/renderTrips.ts` turn that content into HTML
- `vite.config.ts` adds that HTML to the page when the site is built, so it still shows without JavaScript
- `src/life.ts` runs Conway's Game of Life behind the intro
