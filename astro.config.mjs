import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://heyvoca.ghmate.com',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({ filter: (page) => !page.endsWith('/go') && !page.endsWith('/go/') }),
  ],
});
