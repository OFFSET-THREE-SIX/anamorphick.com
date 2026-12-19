import { defineConfig } from 'astro/config';

// Static output, deployed to Cloudflare Pages. Pages Functions in /functions
// handle the enquiry and newsletter forms. English is served at the root and
// Japanese under /ja/ (see src/pages/[...lang]).
export default defineConfig({
  site: 'https://anamorphick.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
