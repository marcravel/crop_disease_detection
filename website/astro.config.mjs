// @ts-check
import { defineConfig } from 'astro/config';

// Static site: `astro build` writes plain HTML, CSS and JS to ./dist.
// No server adapter, no serverless functions, no environment variables.
// When the public domain is known, set `site` (e.g. 'https://agrilens.vercel.app')
// so Astro can emit absolute URLs.
export default defineConfig({
  output: 'static',
});
