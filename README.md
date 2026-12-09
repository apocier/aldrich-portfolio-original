# Aldrich Jarl Ocier — Developer Portfolio

A React + Vite single-page portfolio styled with Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

## Personalize

- Replace the sample project entries in `src/data/portfolio.js` with your real project details and repository links.
- Replace `https://github.com/apocier` in `src/components/Hero.jsx`, `src/components/Projects.jsx`, and `src/components/Contact.jsx` with your preferred GitHub profile or project URLs.
- Update the skills, bio, and contact details as you like.

The light/dark theme preference is saved in local storage. Project cards can be filtered by category, and the navigation collapses to a mobile menu on smaller screens.

## Deploy to GitHub Pages

Push this project to a public GitHub repository on the `main` branch. In the repository settings, choose **Pages → Build and deployment → GitHub Actions**. The workflow in `.github/workflows/deploy.yml` will build and publish the site after each push; it automatically uses the repository name as the Pages base path.
