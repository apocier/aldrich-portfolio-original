# Aldrich | My Own Personal Portfolio

The original multi-page HTML, CSS, and JavaScript portfolio recreated as a React + Vite + Tailwind single-page application. It retains the Columbina background and soundtrack, profile, skills, projects, and contact details.

## Run locally

```sh
npm install
npm run dev
```

Content is stored in arrays in `src/data/portfolio.js`. The theme preference uses the original site's `theme` local-storage key; projects can be filtered, the navigation collapses on mobile, and the speaker control starts or pauses the soundtrack.

## Deploy to GitHub Pages

Push this project to a public GitHub repository on the `main` branch. In the repository settings, choose **Pages → Build and deployment → GitHub Actions**. The workflow in `.github/workflows/deploy.yml` will build and publish the site after each push; it automatically uses the repository name as the Pages base path.
