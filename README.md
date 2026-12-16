# zenas — Geenesh Acharya Portfolio

Personal portfolio live at https://zenas.netlify.app/
Full-stack developer · SNHU Computer Science · U.S. Army Reserve, Secret cleared.

Built with React (.jsx components) + SCSS, deployed automatically from GitHub to Netlify on every push to `main`.

## Folder structure (same pattern as Astrobot-Rover)
```
public/                 index.html, _redirects, assets/ (resume PDF)
src/
  App.js                page composition
  index.js              React entry
  Assets/Profile/       photos
  Components/
    NavBar/  Hero/  Stats/  Story/  Skills/
    Projects/  Experience/  Education/  Contact/  Footer/
                        each: <name>.jsx + <name>.scss
  data/content.js       all site content (story, skills, projects, jobs)
  hooks/                useReveal (scroll animation), useTilt (3D cards)
  styles/               _variables.scss, global.scss
```

## Run locally
`npm install` then `npm start` · Production: `npm run build` (publish folder: `build`)
