# Sanikant Kushwaha — Portfolio

Personal portfolio website for Sanikant Kushwaha, a MERN stack developer based in Nepal.

Live site: [www.sanikant.com.np](https://www.sanikant.com.np/)

## Built with

- Semantic HTML, CSS, and vanilla JavaScript (no framework, no build step)
- Section-based HTML loaded dynamically via the Fetch API
- CSS custom properties and a warm editorial visual system
- Google Fonts (Instrument Serif, DM Sans, DM Mono)

## Features

- Responsive, accessible layout
- Project case studies with live links and thumbnails
- Downloadable CV
- Contact form (Formspree)
- Scroll reveal animations with `prefers-reduced-motion` support
- SEO metadata, Open Graph/Twitter cards, JSON-LD, sitemap, robots, and web manifest

## Project structure

```text
.
├── index.html
├── css/          # Global styles and per-section styles
├── js/           # Section loader and UI behavior
├── sections/     # HTML partials for each page section
├── assets/       # Portrait, CV, and social share image
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── site.webmanifest
```

## Run locally

No install required. Serve the folder with any static server:

```bash
npx serve .
```

Then open the local URL shown in the terminal.
