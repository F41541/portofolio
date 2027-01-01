import type { APIRoute } from "astro";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/utils";

export const GET: APIRoute = () => {
  const baseUrl = SITE_URL.replace(/\/$/, "");

  const paths = [
    "/",
    "/projects/",
    "/store/",
    "/jasa-pembuatan-website-cirebon/",
    "/about/",
    "/contact/",
    ...getAllProjects().map((project) => `/projects/${project.slug}/`),
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `  <url><loc>${baseUrl}${path}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
