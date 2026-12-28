import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { contactEmail, location, whatsappNumber } from "./src/data/contact.js";

function escapeMarkup(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function productionMetadata(siteUrl) {
  const business = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Nasr Digital",
    email: contactEmail,
    telephone: whatsappNumber,
    address: { "@type": "PostalAddress", addressCountry: "LB" },
    areaServed: [location, "Worldwide"],
    ...(siteUrl ? { url: siteUrl, logo: new URL("favicon.png", siteUrl).href } : {}),
  };

  return {
    name: "nasr-production-metadata",
    transformIndexHtml(html) {
      const tags = [`<script type="application/ld+json">${JSON.stringify(business).replace(/</g, "\\u003c")}</script>`];
      if (siteUrl) {
        const url = escapeMarkup(siteUrl);
        const image = escapeMarkup(new URL("social.jpg", siteUrl).href);
        tags.push(
          `<link rel="canonical" href="${url}">`,
          `<meta property="og:url" content="${url}">`,
          `<meta property="og:image" content="${image}">`,
          `<meta name="twitter:image" content="${image}">`,
        );
      }
      return html.replace("<!-- production-metadata -->", tags.join("\n  "));
    },
    generateBundle() {
      let robots = "User-agent: *\nAllow: /\n";
      if (siteUrl) {
        const sitemap = new URL("sitemap.xml", siteUrl);
        robots += `Sitemap: ${sitemap.href}\n`;
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeMarkup(siteUrl)}</loc></url></urlset>\n`,
        });
      }
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
    },
  };
}

export default defineConfig(({ mode }) => {
  const { NASR_SITE_URL } = loadEnv(mode, process.cwd(), "NASR_");
  let siteUrl;
  if (NASR_SITE_URL) {
    const parsed = new URL(NASR_SITE_URL);
    if (parsed.protocol !== "https:" || parsed.search || parsed.hash || parsed.username || parsed.password) {
      throw new Error("NASR_SITE_URL must be a public HTTPS site URL without credentials, query, or fragment.");
    }
    parsed.pathname = parsed.pathname.replace(/\/*$/, "/");
    siteUrl = parsed.href;
  }

  return {
    base: "./",
    plugins: [react(), productionMetadata(siteUrl)],
  };
});
