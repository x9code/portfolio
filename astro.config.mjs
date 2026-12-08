import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  integrations: [
    react(),
    ...(process.env.PRIVATE_PREVIEW === '1' ? [{
      name: 'private-resume-editor',
      hooks: { 'astro:config:setup': ({ injectRoute }) =>
        injectRoute({ pattern: '/resume-editor', entrypoint: './src/private/EditorPage.astro' }) }
    }] : [])
  ]
});
