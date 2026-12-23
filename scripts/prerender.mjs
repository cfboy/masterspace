// Post-build step: renders "/" (es) and "/en/" to static HTML with live CMS content, so search
// engines and visitors get the full page without waiting for JavaScript. Also writes the sitemap
// and a real 404 page. Runs after `vite build` and `vite build --ssr` (see package.json).
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

const { render, buildHead, buildSitemap, fetchContent } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
);

const content = await fetchContent();
if (!content.services.length || !content.projects.length) {
  throw new Error('Prerender aborted: Sanity returned no services or projects.');
}

const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const HEAD = /<!--app-head-->[\s\S]*?<!--\/app-head-->/;
const BODY = '<!--app-html-->';
if (!HEAD.test(template) || !template.includes(BODY)) {
  throw new Error('Prerender aborted: placeholders missing from index.html.');
}

// Fonts used in the first paint: preloading them avoids a visible swap
const fontPreload = (await readdir(resolve(dist, 'assets')))
  .filter((f) => /^(pt-serif-caption|caudex)-latin-400-normal.*\.woff2$/.test(f))
  .map(
    (f) =>
      `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />\n    `
  )
  .join('');

const data = JSON.stringify(content).replace(/</g, '\\u003c');

// Replacer functions: content may contain "$&"-style sequences
for (const [lang, file] of [
  ['es', 'index.html'],
  ['en', 'en/index.html'],
]) {
  const html = template
    .replace('<html lang="es"', `<html lang="${lang}"`)
    .replace(HEAD, () => fontPreload + buildHead(lang, content))
    .replace(BODY, () => render(lang, content))
    .replace(
      '</body>',
      () => `<script type="application/json" id="ms-content">${data}</script>\n  </body>`
    );
  await mkdir(dirname(resolve(dist, file)), { recursive: true });
  await writeFile(resolve(dist, file), html);
}

const notFound = template
  .replace(
    HEAD,
    `${fontPreload}<title>Página no encontrada | Master Space LLC</title>\n    <meta name="robots" content="noindex" />`
  )
  .replace(/<script type="module"[\s\S]*?<\/script>/g, '')
  .replace(/<link rel="modulepreload"[^>]*>/g, '')
  .replace(/<form[\s\S]*?<\/form>/, '')
  .replace(
    BODY,
    `<main class="shell flex min-h-svh flex-col items-start justify-center gap-6">
        <h1 class="font-display text-4xl md:text-6xl">Esta página no existe</h1>
        <p class="text-muted-foreground text-lg">El enlace pudo cambiar o tener un error. <span lang="en">This page does not exist.</span></p>
        <p class="flex flex-wrap gap-3"><a class="btn btn-primary" href="/">Volver al inicio</a> <a class="btn btn-outline" href="/en/" lang="en" hreflang="en">Go to the English site</a></p>
      </main>`
  );
await writeFile(resolve(dist, '404.html'), notFound);
await writeFile(resolve(dist, 'sitemap.xml'), buildSitemap(content));
await rm(ssrDir, { recursive: true, force: true });

console.log(
  `Prerendered / and /en/ (${content.projects.length} projects, ${content.services.length} services), 404.html, sitemap.xml`
);
