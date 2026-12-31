import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

import { caseStudies } from './src/data/caseStudies';
import { SITE_URL } from './src/data/site';
import { publishedWork } from './src/data/work';

interface RouteMeta {
  path: string;
  title: string;
  description: string;
  image?: string;
  sizedImage?: boolean;
}

function buildRoutes(): RouteMeta[] {
  return [
    {
      path: '/projects',
      title: 'Projects — Dicky Maulana',
      description:
        'Every project, not only the highlights: warehouse platforms, ERP and tax integrations, field apps, and things built for myself — each with what it does and what I contributed.',
    },
    {
      path: '/experience',
      title: 'The journey — Dicky Maulana',
      description:
        'From automation bots to the architecture behind a microservices platform: the roles, the systems, and what each chapter taught.',
    },
    {
      path: '/services',
      title: 'Freelance services — Dicky Maulana',
      description:
        'Freelance full-stack work: business systems, mobile apps, ERP and API integrations, and websites for small businesses — fixed quotes, milestone delivery, and code you own.',
    },
    ...publishedWork.map((item) => {
      const study = caseStudies.find((entry) => entry.slug === item.id);
      const gallery = study?.gallery ?? [];
      const cover = gallery.find((shot) => shot.shape === 'wide') ?? gallery[0];
      const card = `/og/${item.id}.jpg`;
      const hasCard = existsSync(fileURLToPath(new URL(`./public${card}`, import.meta.url)));

      return {
        path: `/projects/${item.id}`,
        title: `${item.title} — Dicky Maulana`,
        description: study?.lede ?? item.description,
        image: hasCard ? `${SITE_URL}${card}` : cover ? `${SITE_URL}${cover.src}` : undefined,
        sizedImage: hasCard,
      };
    }),
  ];
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const pattern = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  return html.replace(pattern, `$1${escapeAttr(value)}$2`);
}

function renderRoute(html: string, route: RouteMeta): string {
  const url = `${SITE_URL}${route.path}`;
  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(route.title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);

  out = setMeta(out, 'name', 'description', route.description);
  out = setMeta(out, 'property', 'og:url', url);
  out = setMeta(out, 'property', 'og:title', route.title);
  out = setMeta(out, 'property', 'og:description', route.description);
  out = setMeta(out, 'name', 'twitter:title', route.title);
  out = setMeta(out, 'name', 'twitter:description', route.description);

  if (route.image) {
    out = setMeta(out, 'property', 'og:image', route.image);
    out = setMeta(out, 'name', 'twitter:image', route.image);
    out = setMeta(out, 'property', 'og:image:alt', route.title);
    if (!route.sizedImage)
      out = out.replace(/\s*<meta property="og:image:(width|height)" content="\d+" \/>/g, '');
  }

  return out;
}

function portfolioPages(): Plugin {
  return {
    name: 'portfolio-pages',
    writeBundle(options, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset' || !options.dir) return;

      const html = String(index.source);
      const outDir = options.dir;

      buildRoutes().forEach((route) => {
        const dir = path.join(outDir, route.path.slice(1));
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, 'index.html'), renderRoute(html, route));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioPages()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    modules: {
      generateScopedName:
        process.env.NODE_ENV === 'production'
          ? '[hash:base64:6]'
          : '[name]__[local]__[hash:base64:4]',
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2022',
  },
});
