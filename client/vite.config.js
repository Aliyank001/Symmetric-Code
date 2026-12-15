import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { solutions } from './src/data/solutions.js';
import { blogPosts } from './src/data/blogPosts.js';
import { legalDocs } from './src/data/legalDocs.js';
import { services } from './src/data/site.js';

function seoFiles() {
  return {
    name: 'symmetric-code-seo-files',
    generateBundle() {
      const siteUrl = (process.env.VITE_SITE_URL || 'https://symmetriccode.tech').replace(/\/+$/, '');
      const publishedLegalDocs = legalDocs.filter(doc =>
        !doc.effectiveDate?.includes('{{') && doc.sections.every(([, body]) => !body.includes('{{')),
      );
      const routes = [
        '/', '/services', ...services.map(service => `/services/${service.slug}`),
        '/solutions', ...solutions.map(item => `/solutions/${item.slug}`),
        '/work', '/pricing', '/project-estimator', '/about', '/team/aaliyan', '/contact', '/insights',
        ...blogPosts.map(post => `/insights/${post.slug}`),
        ...publishedLegalDocs.map(doc => `/legal/${doc.slug}`),
      ];
      const urls = routes.map(path => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>` });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n` });
      const redirects = routes
        .filter(path => path !== '/')
        .map(path => `${path}/ ${path} 301`)
        .join('\n');
      this.emitFile({ type: 'asset', fileName: '_redirects', source: `${redirects}\n` });
    },
  };
}

export default defineConfig({ plugins: [react(), seoFiles()] });
