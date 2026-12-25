export const services = [
  { id: "websites", name: "Professional websites", description: "Give customers a place to discover what you offer, book a service, or get in touch.", examples: "Business websites, redesigns, booking flows, and inquiry forms." },
  { id: "commerce", name: "E-commerce", description: "Make browsing, ordering, and buying easier for your customers.", examples: "Online stores, product catalogs, checkout, and order management." },
  { id: "software", name: "Custom business software", description: "Bring work scattered across spreadsheets, messages, and forms into one place.", examples: "Staff portals, customer tools, request tracking, and approvals." },
  { id: "pos", name: "POS & inventory", description: "Keep checkout, stock, and daily sales in sync.", examples: "Point-of-sale workflows, product catalogs, inventory tracking, and daily sales reports." },
  { id: "automation", name: "Business automation", description: "Reduce repetitive tasks and give your team fewer manual steps to follow up on.", examples: "Notifications, integrations, approvals, and scheduled reporting." },
  { id: "dashboards", name: "Dashboards & analytics", description: "See what’s selling and where work is getting held up without rebuilding reports by hand.", examples: "Sales dashboards, performance reports, and views by branch or team." },
];

export const quoteTypes = [...services, { id: "other", name: "Help me scope it", description: "Tell us what you want to improve and we’ll work from there." }];
