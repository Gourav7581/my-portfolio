import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {profile} from './src/profile.js';
import {cpSync, writeFileSync} from 'node:fs';
import {relative, resolve} from 'node:path';

// Supply an approved HTTPS origin at build time. Never infer it from a preview host.
function metadata() {
  const site = process.env.PORTFOLIO_ORIGIN;
  if (site && (!site.startsWith('https://') || new URL(site).origin !== site)) {
    throw Error('PORTFOLIO_ORIGIN must be an HTTPS origin without a trailing slash');
  }
  const url = site ? site + '/' : undefined;
  const author = { '@type':'Person', name:profile.name, jobTitle:profile.role,
    sameAs:Object.values(profile.social), url };
  const graph = { '@context':'https://schema.org', '@graph':[
    author, {'@type':'WebSite', name:profile.name + ' Portfolio', url,
      author:{'@type':'Person',name:profile.name,url}},
  ]};
  return {
    name:'portfolio-metadata',
    transformIndexHtml() {
      const tags = [{tag:'script',attrs:{type:'application/ld+json'},children:JSON.stringify(graph)}];
      if (url) {
        const image = url + 'gourav-portrait.jpeg';
        tags.push({tag:'link',attrs:{rel:'canonical',href:url}},
          {tag:'meta',attrs:{property:'og:url',content:url}},
          {tag:'meta',attrs:{property:'og:image',content:image}},
          {tag:'meta',attrs:{name:'twitter:image',content:image}},
          {tag:'meta',attrs:{property:'og:image:alt',content:profile.name}});
      }
      return tags;
    },
    writeBundle({dir}) {
      writeFileSync(resolve(dir,'robots.txt'), 'User-agent: *\nAllow: /\n' +
        (url ? 'Sitemap: ' + url + 'sitemap.xml\n' : ''));
      if (url) writeFileSync(resolve(dir,'sitemap.xml'),
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+url+'</loc></url></urlset>');
    },
  };
}

// Keep local Flow masters out of production without changing dev URLs.
function publicAssets() {
  let root;
  return {
    name: 'portfolio-public-assets',
    apply: 'build',
    configResolved(config) { root = config.publicDir; },
    writeBundle({dir}) {
      cpSync(root, resolve(dir), {
        recursive: true,
        filter(path) {
          const name = relative(root, path).replaceAll('\\', '/');
          return !['favicon.svg','resume/preview.png'].includes(name) && !/^cinematic\/[^/]+\.mp4$/i.test(name);
        },
      });
    },
  };
}
export default defineConfig({
  plugins: [react(), publicAssets(), metadata()],
  // Browser profiles and screenshots are not application entry points.
  optimizeDeps: { entries: ['index.html'] },
  server: { watch: { ignored: ['**/artifacts/**', '**/.npm-cache/**'] } },
  build: {
    copyPublicDir: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-core': ['react', 'react-dom'],
        },
      },
    },
  },
});
