# Ehtiram (Ezra) Shukurov: Portfolio

Personal portfolio: XR research (MS thesis on virtual evaluator realism and stress), software engineering, graphics, and VR projects.

**Live site:** [ehtiram-shukurov.github.io](https://ehtiram-shukurov.github.io/)

## Stack

React + Vite, with English and Azerbaijani content and a responsive layout. Published through GitHub Pages.

## Development

```bash
npm ci
npm run dev
```

```bash
npm run lint
npm run build
```

## Content

- `src/content.js`: English and Azerbaijani copy, thesis card, projects, experience, and skills. `SHOWCASE_LIVE` shows the thesis project page link once that page is public.
- `src/App.css`: styles for desktop and mobile, including reduced-motion support.
- `public/resume.pdf`: current résumé, available at `/resume.pdf`.

## Deployment

```bash
npm run deploy
```

This builds the project and publishes `dist` to the `gh-pages` branch. Keep source changes on `main` so the live build can be reproduced.

---

*Original design and content put together with the help of Claude (Anthropic).*
