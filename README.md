# Lumen Studio

React + Vite + Framer Motion portfolio site.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Structure
```
index.html
vite.config.js
public/favicon.svg
src/
  main.jsx            entry
  App.jsx             page order
  data/content.js     projects, services, process steps (edit your copy here)
  components/         Nav, Hero, Work, Services, Process, About, Contact, Footer, Cover
  styles/global.css   design tokens and all styles
```
Replace the generated `Cover` art with real images by swapping `<Cover />` for `<img>` in `Work.jsx`.
