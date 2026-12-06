// Launch guard: at the end of every build, list the facts the site still needs from the
// university. A normal build only warns. A strict build (CUP_STRICT=1) fails, so the
// production build cannot ship while a fact is missing.
import { readFileSync } from 'node:fs';

/** Facts that the site's own data cannot check. Remove a line once the university answers it. */
const openQuestions = [
  'Official college names: the current site uses two names for some colleges (see nameNote in src/data/site.ts).',
  'CUP Hymn: confirm the spelling of the lyrics (src/components/about/about-facts.ts).',
  'Leadership: confirm the spelling "Redo" (Ellain Redo) and Atty. Severo C. Madrona Jr.\'s dean posts.',
  'CUP-TESDA TVI: no contact details are published.',
];

function findGaps(root) {
  const gaps = [];
  const data = readFileSync(new URL('src/data/site.ts', root), 'utf8');
  const nullUrls = (data.match(/url:\s*null/g) ?? []).length;
  if (nullUrls) gaps.push(`Admission test forms: ${nullUrls} form(s) have no web address (url: null in src/data/site.ts), so they are reachable by QR code only.`);
  return gaps;
}

export default function launchGuard() {
  let site;
  return {
    name: 'cup-launch-guard',
    hooks: {
      'astro:config:done': ({ config }) => { site = config.site; },
      'astro:build:done': ({ logger }) => {
        const root = new URL('./', import.meta.url);
        const gaps = findGaps(root);
        if (!site) gaps.push('Domain: no `site` in astro.config.mjs, so there is no canonical URL or sitemap yet.');
        const all = [...gaps, ...openQuestions];
        if (!all.length) return;
        const list = all.map((g) => `  - ${g}`).join('\n');
        if (process.env.CUP_STRICT === '1') {
          throw new Error(`Launch guard: ${all.length} fact(s) still missing:\n${list}`);
        }
        logger.warn(`${all.length} fact(s) still needed from the university before launch:\n${list}\n  (Run with CUP_STRICT=1 to fail the build instead.)`);
      },
    },
  };
}
