import { services } from "./services.js";
import { projects } from "./projects.js";

export const homeMeta = {
  title: "Nasr Digital | Website & Custom Software Development in Lebanon",
  description: "Nasr Digital builds websites, e-commerce platforms, POS and inventory systems, and custom business software in Lebanon and worldwide.",
};

const metadata = {
  "/": homeMeta,
  "/services": { title: "Website & Software Development Services", description: "Explore website development, online stores, POS and inventory software, business automation, and dashboards from Nasr Digital." },
  "/solutions": { title: "Digital Solutions for Business Operations", description: "Find practical solutions for retail, hospitality, online stores, internal workflows, and reporting." },
  "/work": { title: "Selected Development Work", description: "Explore Charbel Nasr’s professional development work in self-service portals, admissions, finance workflows, and internal support." },
  "/about": { title: "About Charbel Nasr", description: "Meet the founder and developer behind Nasr Digital, an independent digital solutions business in Lebanon." },
  "/quote": { title: "Start a Project", description: "Tell Nasr Digital about your website, online store, software, or business automation project.", noindex: true },
  "/privacy": { title: "Project Inquiry Privacy", description: "Learn how Nasr Digital handles information submitted with a project inquiry." },
};

export function getPageMeta(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return homeMeta;
  const service = services.find(({ id }) => path === `/services/${id}`);
  const project = projects.find(({ id }) => path === `/work/${id}`);
  let page = metadata[path === "/contact" ? "/quote" : path];
  if (service) page = { title: service.name, description: service.description };
  if (project) page = { title: project.title, description: project.overview };
  page ??= { title: "Page not found", description: "This Nasr Digital page could not be found.", noindex: true };
  return { ...page, title: page.title + " | Nasr Digital" };
}
