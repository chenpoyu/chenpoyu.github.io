# Poyu Chen 陳柏妤 | Personal Website

English | [繁體中文](./README.zh-TW.md)

Live at <https://poyu-chen.pyvot.uk/>

The personal website of Poyu Chen, R&D Manager: who I am, selected work, how I build software with AI, and how to get in touch. The blog is a separate project served at `/my-blog/`.

## Pages

| Page | URL | Content |
| --- | --- | --- |
| Home | `/` | Introduction, four key numbers, highlights, how I work, the three latest blog posts |
| Selected work | `/cases` | Five system case studies (situation / what I did / result, with optional diagrams), the seven-stage AI workflow, shipped projects |
| About | `/about` | Introduction, experience, strengths, contact (email and form) |

- English pages live under `/en/`, for example `/en/cases`.
- Client names are always anonymized.
- URLs from before the redesign (`/profile`, `/work`, `/tech-architecture`, `/ai-workflow`, `/portfolio`) redirect to the new pages. The mapping is `REDIRECTS` in `src/seo/pages.js`.

## Stack

- Vue 3, Quasar 2 (`@quasar/app-vite` 3), Vue Router, Pinia, vue-i18n
- Mermaid for architecture diagrams, loaded only when a visitor opens one
- Formspree for the contact form
- GitHub Pages: pushing to `master` builds and deploys through GitHub Actions

## Development

Requires Node.js 24.

```bash
npm ci          # install dependencies
npm run dev     # dev server
npm run lint    # ESLint
npm run build   # build to dist/spa, plus static HTML per page, redirect pages, 404.html and sitemap.xml
```

## Structure

```
├── public/              # favicon, share image, robots.txt
├── scripts/
│   ├── prerender.js     # after the build: static HTML per page with SEO tags, redirect pages, 404.html, sitemap.xml
│   └── og/              # share image source (HTML) and render script
├── src/
│   ├── components/      # ContactForm and layout components (BentoGrid, NodePipeline, VerticalStepper, BrowserFrame)
│   ├── composables/     # theme, localized paths, reveal animation, blog posts, structured data
│   ├── i18n/            # copy in zh-tw and en-us (site.js holds the three pages)
│   ├── layouts/         # Header, MainLayout
│   ├── pages/           # Home, Cases, About, Error404
│   ├── router/          # routes (Chinese at /, English at /en/)
│   ├── seo/             # titles, descriptions, share image, hreflang and old-URL mapping
│   ├── stores/          # navigation menu
│   └── utils/           # structured data, diagrams, scroll animation
└── index.html
```

## Editing content

- Copy: `src/i18n/zh-tw/site.js` and `src/i18n/en-us/site.js`. Change both languages together.
- Experience: `experience.timeline` in `src/i18n/*/index.js`.
- Search titles and descriptions: `src/seo/pages.js`.
- Share image: edit `scripts/og/og-site.html`, then run `node scripts/og/render.mjs` (needs `playwright-core` and a local Chrome).

## Author

Poyu Chen 陳柏妤, R&D Manager
- Email: chenpoyu1123@gmail.com
- GitHub: [@chenpoyu](https://github.com/chenpoyu)
