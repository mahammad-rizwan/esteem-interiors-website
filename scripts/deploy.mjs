// Builds the site for GitHub Pages into docs/ (Pages serves main → /docs), then commits and pushes.
// Usage: npm run deploy            (build + publish)
//        npm run deploy -- --no-push  (build only, to check docs/ locally)
import { execSync } from 'child_process';
import fs from 'fs';
import { PAGES, SITE_URL } from './routes.mjs';

// Served from the custom domain root (Namecheap DNS → GitHub Pages).
const DOMAIN = 'esteeminteriorsconsultants.com';
const run = (cmd, env) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

run('npx vite build --outDir docs --emptyOutDir', { BASE_PATH: '/' });
fs.writeFileSync('docs/.nojekyll', '');
fs.writeFileSync('docs/CNAME', `${DOMAIN}\n`);

const template = fs.readFileSync('docs/index.html', 'utf8');
// Swap in one page's title, description, canonical and share tags.
const pageHtml = (path, { title, description }) => {
  const url = SITE_URL + (path === '/' ? '/' : path + '/');
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`],
    [/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`],
    [/(<link rel="canonical" href=")[^"]*/, `$1${url}`],
    [/(<meta property="og:url" content=")[^"]*/, `$1${url}`],
    [/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`],
    [/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`],
  ];
  return swaps.reduce((html, [re, rep]) => {
    if (!re.test(html)) throw new Error(`SEO tag missing in index.html: ${re}`);
    return html.replace(re, rep);
  }, template);
};

// Every route gets its own index.html (200 status + its own title/description for Google and link previews).
for (const [path, page] of Object.entries(PAGES)) {
  const dir = 'docs' + (path === '/' ? '' : path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + '/index.html', pageHtml(path, page));
}
// Unknown URLs fall back to the app (which shows its Not Found page) but are kept out of search results.
fs.writeFileSync('docs/404.html', template.replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex"').replace(/\s*<link rel="canonical"[^>]*>/, ''));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : p + '/'}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : p.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);

if (process.argv.includes('--no-push')) { console.log('Built docs/ (not published).'); process.exit(0); }
run('git add docs');
try { run('git commit -m "Deploy site" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"'); } catch { console.log('No changes to deploy.'); }
run('git push origin HEAD:main');
console.log(`Published → https://${DOMAIN}/`);
