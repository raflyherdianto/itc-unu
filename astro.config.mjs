// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://itc-unu.cobalab.web.id',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), sitemap()]
});