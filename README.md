# Ooi Kwong Yang — portfolio

Source for [ooiky.vercel.app](https://ooiky.vercel.app), the personal site of Ooi Kwong Yang, a Java backend developer and Computer Science (Multimedia) student at Universiti Malaya.

- A typing terminal in the hero (`help`, `whoami`, `projects`, `play`)
- A 3D view of the layered Java service flow from my internship, built with three.js and loaded only when it scrolls into view
- A small Rhythm of Ages game behind the terminal's `play` command
- `⌘K` / `Ctrl+K` command palette

## Stack

React 19, Vite, React Router, three.js, EmailJS. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to build/, including sitemap.xml and robots.txt
```

## Editing content

All text, projects, experience and education live in [`src/data/portfolio.js`](src/data/portfolio.js). Add a project to the `projects` list (first entry gets the large slot) and it also appears in the sitemap on the next build.
