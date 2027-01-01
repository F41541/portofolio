import type { APIRoute } from "astro";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/utils";

export const GET: APIRoute = () => {
  const baseUrl = SITE_URL.replace(/\/$/, "");
  const today = new Date().toISOString().split("T")[0];

  const routes = [
    { path: "/", lastmod: today, changefreq: "weekly", priority: "1.0" },
    { path: "/projects/", lastmod: today, changefreq: "weekly", priority: "0.9" },
    { path: "/store/", lastmod: today, changefreq: "weekly", priority: "0.9" },
    {
      path: "/jasa-pembuatan-website-cirebon/",
      lastmod: today,
      changefreq: "weekly",
      priority: "0.95",
    },
    { path: "/about/", lastmod: today, changefreq: "monthly", priority: "0.8" },
    { path: "/contact/", lastmod: today, changefreq: "monthly", priority: "0.7" },
  ];

  const projectRoutes = getAllProjects().map((project) => ({
    path: `/projects/${project.slug}/`,
    lastmod: project.frontmatter.date || today,
    changefreq: "monthly",
    priority: "0.8",
  }));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...routes, ...projectRoutes]
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
