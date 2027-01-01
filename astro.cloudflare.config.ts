import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import responsiveImages from './src/integrations/responsive-images';

// Isolated preview only; the ordinary Astro/Vercel configuration stays unchanged.
export default defineConfig({
  site: 'https://maruthicollegeedu.org',
  trailingSlash: 'always',
  adapter: cloudflare({ imageService: 'passthrough', prerenderEnvironment: 'node', configPath: 'wrangler.preview.jsonc' }),
  session: false,
  build: { format: 'directory' },
  vite: { resolve: { alias: [{ find: './content-transport', replacement: fileURLToPath(new URL('./cloudflare/content-transport.ts', import.meta.url)) }] } },
  outDir: './dist-cloudflare',
  integrations: [responsiveImages(), sitemap()],
});
