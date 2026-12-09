# Aldrich Jarl Ocier — Developer Portfolio

A React + Vite single-page portfolio styled with Tailwind CSS, adapted from Aldrich's original HTML/CSS/JavaScript portfolio.

## Run locally

```sh
npm install
npm run dev
```

## Personalize

- Update project entries, skill groups, and contact links in `src/data/portfolio.js`.
- The existing BMO project and personal contact links are carried over from the original portfolio.

The light/dark preference uses the original site's `theme` local-storage key. Project cards can be filtered by category, and the navigation collapses to a mobile menu on smaller screens.

The original Columbina background artwork is in `src/assets/columbina.jpg`, and its soundtrack is in `src/assets/columbina.mp3`; the floating speaker button starts and pauses the soundtrack.

## Deploy to GitHub Pages

Push this project to a public GitHub repository on the `main` branch. In the repository settings, choose **Pages → Build and deployment → GitHub Actions**. The workflow in `.github/workflows/deploy.yml` will build and publish the site after each push; it automatically uses the repository name as the Pages base path.
