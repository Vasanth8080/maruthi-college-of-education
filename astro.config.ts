import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import responsiveImages from './src/integrations/responsive-images';

export default defineConfig({
  site: 'https://maruthicollegeedu.org',
  trailingSlash: 'always',
  adapter: vercel({ isr: false }),
  build: { format: 'directory' },
  integrations: [
    responsiveImages(),
    sitemap(),
  ],
});
