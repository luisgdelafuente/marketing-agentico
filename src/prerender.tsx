import { readFile, writeFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { App } from './App';
import { brand } from './brand';

const { seo } = brand;
const template = await readFile('dist/index.html', 'utf8');
const paths = Object.keys(seo.perRoute);
for (const path of [...paths, '/404']) {
  const context = {} as { helmet: HelmetServerState };
  const body = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}><App /></StaticRouter>
    </HelmetProvider>
  );
  const { title, meta, link, script } = context.helmet;
  const head = [title, meta, link, script].join('\n');
  const html = template.replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  await writeFile(file, html);
}

await writeFile('dist/llms.txt', seo.llmsTxt);
await writeFile('dist/robots.txt', seo.robotsTxt);
if (seo.baseUrl) {
  const urls = paths.map(path => `  <url><loc>${seo.baseUrl}${path}</loc></url>`);
  await writeFile('dist/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, '</urlset>'
  ].join('\n'));
} else {
  console.warn('Set VITE_SITE_URL or Netlify URL to generate the sitemap and absolute metadata.');
}
