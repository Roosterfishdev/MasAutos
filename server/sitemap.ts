import { type Car } from "@shared/schema";
import { generateCarSlug } from "../client/src/utils/seo";

export function generateSitemap(cars: Car[]): string {
  const baseUrl = "https://masautos.replit.app";
  
  // Static pages
  const staticPages = [
    { url: baseUrl, lastmod: new Date().toISOString(), priority: '1.0' },
    { url: `${baseUrl}/login`, lastmod: new Date().toISOString(), priority: '0.3' },
    { url: `${baseUrl}/signup`, lastmod: new Date().toISOString(), priority: '0.3' },
  ];
  
  // Car pages
  const carPages = cars.map(car => ({
    url: `${baseUrl}/car/${generateCarSlug(car)}`,
    lastmod: car.createdAt ? new Date(car.createdAt).toISOString() : new Date().toISOString(),
    priority: '0.8'
  }));
  
  const allPages = [...staticPages, ...carPages];
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return sitemap;
}