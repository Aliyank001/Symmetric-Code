import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
const clientRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = join(clientRoot, 'dist');

const vite = await createServer({
  configFile: join(clientRoot, 'vite.config.js'),
  root: clientRoot,
  ssr: { noExternal: ['react-helmet-async'] },
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render, prerenderRoutes } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const template = await readFile(join(outputRoot, 'index.html'), 'utf8');

  const renderPage = route => {
    const { appHtml, helmet } = render(route);
    const metadata = [
      helmet.title.toString(), helmet.meta.toString(), helmet.link.toString(), helmet.script.toString(),
    ].filter(Boolean).join('\n    ');
    const html = template
      .replace(/<title>[^<]*<\/title>/, '')
      .replace(/\s*<meta name="description"[^>]*\/>/, '')
      .replace('</head>', `    ${metadata}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root" data-prerendered="true">${appHtml}</div>`);
    return html;
  };

  for (const route of prerenderRoutes) {
    const html = renderPage(route);
    const pagePath = route === '/'
      ? join(outputRoot, 'index.html')
      : join(outputRoot, `${route.replace(/^\/+|\/+$/g, '')}.html`);
    await mkdir(dirname(pagePath), { recursive: true });
    await writeFile(pagePath, html, 'utf8');
  }

  await writeFile(join(outputRoot, '404.html'), renderPage('/__not-found__'), 'utf8');
  process.stdout.write(`Prerendered ${prerenderRoutes.length} routes.\n`);
} finally {
  await vite.close();
}
