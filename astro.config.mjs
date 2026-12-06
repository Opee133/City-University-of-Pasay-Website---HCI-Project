// @ts-check
import { defineConfig } from 'astro/config';
import launchGuard from './launch-guard.mjs';

// https://astro.build/config
// `site` is left out on purpose until the university's domain is known (the launch guard reminds you).
export default defineConfig({
  integrations: [launchGuard()],
});
