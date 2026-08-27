# Tushar Chand — Cybersecurity Student Portfolio

A React + Vite portfolio built to represent an actively-learning cybersecurity
student — not a finished expert. Dark, technical, minimal design with a
signature ambient "liquid" cursor effect.

## Stack
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (installed and available for further animation work)
- lucide-react (icons) + react-icons (brand logos: GitHub, LinkedIn)

## Getting started

```bash
npm install
npm run dev       # start local dev server (usually http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Editing your content

Almost everything you'll want to change lives in **one file**:

```
src/config/profile.js
```

That includes your name, tagline, summary, skills (and whether each is
"solid" or "learning"), the "Currently Exploring" list, project cards,
the journey timeline, future goals, nav links, and your GitHub/LinkedIn/
email under `socials`.

Your photo is at `src/assets/tushar.jpeg` — replace that file (keep the
same filename, or update the import in `src/components/Hero.jsx`) to swap it.

## Project structure

```
src/
  assets/                your photo + static assets
  config/
    profile.js           <-- all editable content lives here
  hooks/
    useReveal.js          scroll-reveal IntersectionObserver hook
  components/
    ui/
      Reveal.jsx           scroll-reveal wrapper
      SectionHeading.jsx   consistent section headings
    Nav.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    CurrentlyExploring.jsx
    Projects.jsx
    Timeline.jsx
    Goals.jsx
    GitHubSection.jsx
    Contact.jsx
    Footer.jsx
    LiquidField.jsx        the ambient liquid cursor-follow effect
  App.jsx
  main.jsx
  index.css                design tokens (colors, fonts) + global styles
```

## Notes
- The GitHub section is placeholder-ready — wire it to the GitHub REST API
  or a widget once you want live stats/repos.
- Project cards in `profile.js` are placeholders — swap in real repos as
  they're ready; nothing here was invented on your behalf.
- Reduced motion is respected throughout (the liquid effect and scroll
  reveals turn off automatically if the visitor has that OS setting on).
- Deploy anywhere that serves a static site: Vercel, Netlify, GitHub Pages,
  Cloudflare Pages. Build output goes to `dist/`.
