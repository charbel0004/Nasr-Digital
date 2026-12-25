# Nasr Digital

The Nasr Digital business website and quote builder. Built with React, Vite, React Router, and EmailJS.

## Local development

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Run `npm run build` to build the site into `dist/`. Run `npm run preview` to review the production build locally.

## GitHub Pages

In the Nasr Digital repository, set **Settings → Pages → Source** to **GitHub Actions**. The included workflow publishes pushes to `main` and can also run manually. If the repository uses a different default branch, update the workflow trigger.

Relative assets support both a repository URL and a custom domain. Routes such as `/#/quote?service=pos` load directly and survive a refresh on static hosting.

The quote builder uses the existing EmailJS service and template and includes an email fallback. If the EmailJS account uses an origin allowlist, add the deployed site’s origin. Test delivery once the site is hosted.
