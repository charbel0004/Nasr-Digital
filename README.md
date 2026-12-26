# Nasr Digital

A React and Vite website for Nasr Digital’s website development, e-commerce, and business software services. The site uses React Router’s HashRouter for GitHub Pages and EmailJS for project inquiries.

## Local development

Use Node.js 22.12 or a newer supported LTS release.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production output is in `dist/`. To test a direct link, open `/#/quote?service=pos` on the preview server and refresh.

## Deploy to GitHub Pages

The production build uses `https://digital.charbel-nasr.online/` from `.env.production`.

1. Make source changes on `Dev` and open a pull request into `main`. Build from `main` after the pull request is merged.
2. Run `npm ci` and `npm run build` on `main`. The output in `dist/` includes the custom-domain `CNAME` file and `.nojekyll`.
3. Check out `gh-pages` in a separate worktree and copy the **contents** of `dist/` into its root. Replace the previous build, including any old hashed assets. Commit and push only to `gh-pages` for this publishing step.
4. In [repository Pages settings](https://github.com/charbel0004/Nasr-Digital/settings/pages), use **Deploy from a branch → gh-pages → / (root)** with **Enforce HTTPS**. The DNS zone in GoDaddy uses a CNAME named `digital` pointing to `charbel0004.github.io`.
5. Check a direct service or case-study route and a preselected inquiry on the live domain. Confirm email delivery on controlled test deployments.

For a different production hostname, update `.env.production` or override `NASR_SITE_URL` when building.

Vite uses a relative asset base. The app supports both a project subdirectory and a custom domain, and retains `/#/contact` as an alias for the inquiry form. The standalone HTML pages and their scripts were removed.

## Content and files

- `src/data/services.js`, `solutions.js`, and `projects.js` hold service IDs, scenarios, case studies, and attribution. Case studies can include a verified `stack` list. Add any future Nasr Digital engagements with their own project attribution and approved visual assets.
- `src/data/contact.js` holds the existing email and WhatsApp number, location, and optional verified social links. Add a profile link only after verification.
- `src/pages/` contains route content. `src/components/` contains shared navigation, footer, buttons, FAQ, service and project cards, mockups, and form fields. `src/styles/` contains the design tokens and responsive styles.
- `public/` contains the ND favicon, the 1200 × 630 social image, and self-hosted Latin WOFF2 fonts with their licenses. Product mockups use original HTML, CSS, and vector illustrations with sample data.

## EmailJS

The app retains the original service, template, and browser public key. The form builds the payload in `src/utils/inquiry.js`. Keep these template variables in the EmailJS dashboard:

| Template variable | Content |
| --- | --- |
| `user_name` | Full name |
| `user_email` | Email address for replies |
| `message` | Project type, company, objective, description, timeline or target date, budget, existing URL, and contact details and preference |

The added fields are formatted within `message`, so the template does not need new placeholders if it already renders that variable. Confirm the recipient and **Reply-To** mapping in the dashboard, and add the production origin if the account uses an origin allowlist. Send one controlled live inquiry after deployment. The browser verification intercepted requests and checked the payload without sending mail.

The static site uses a hidden honeypot, EmailJS client throttling, and an in-flight submission guard. These are basic controls. Dashboard origin restrictions are configured separately. Keep private keys out of the bundle. The form also offers a prefilled email fallback.

## Search and sharing

The application updates the title and meta description when navigating. The base HTML supplies the site’s Open Graph identity and structured business data. A confirmed `NASR_SITE_URL` adds the canonical home URL, absolute sharing-image URL, and a sitemap for the homepage. On project GitHub Pages URLs, crawlers look for `robots.txt` at the host root, so submit the generated sitemap through the available search console for the project.

Hash routes share one HTTP document and one social preview. Google recommends [regular URLs for distinct page content](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics). If individual pages later need independently indexable URLs and social cards, migrate to history-based routing with a static entry for each public path. Configure Vite’s repository base for those paths and retain a client-side migration for old hash links. This allows direct loads on GitHub Pages without server rewrites.

## Owner review before publishing

- Confirm DNS and HTTPS on the production URL and verify the EmailJS recipient and reply configuration.
- Review the privacy notice for actual inquiry retention or deletion practices, who can access the inbox, and the applicable privacy contact. Add confirmed policy details if needed.
- Review the public founder profile and case-study copy. Portfolio visuals are sanitized illustrations. Add a founder photo, social profile, institutional name, production screenshot, or stack details only after confirming the asset, attribution, and permission to publish.

## Verification

The production build was tested in Chrome at 360, 390, 768, 1024, 1440, and 1920 pixels on a simulated GitHub Pages subpath. Checks covered direct routes, unknown links, overflow, keyboard navigation and focus, service preselection, form validation and review, and mocked EmailJS failure, retry, and duplicate prevention. Email and WhatsApp destinations were checked without dispatching messages. Automated accessibility and performance measurements are local and do not certify production behavior or full WCAG conformance.

The final local Lighthouse 13.9.1 homepage runs scored 100 in Performance, Accessibility, Best Practices, and SEO in both mobile and desktop presets. Largest Contentful Paint was 0.8 seconds on mobile and 0.3 seconds on desktop. Axe reported zero violations across 12 audited page and form states, including the open mobile menu and all three inquiry steps.
