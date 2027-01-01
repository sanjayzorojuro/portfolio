import { defineConfig } from 'vite';
import { projects } from './src/projects.ts';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'pages-asset-urls',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        // GitHub Pages can serve a cached document after removing the previous build.
        // Keep a stable asset path and use its content hash as the cache key.
        const legacy = {
          js: ['main-B4gWQnWM.js', 'main-Cibxxo-a.js'],
          css: ['main-DIVWBwdq.css', 'main-Bq0MUb8O.css'],
        };
        for (const file of Object.values(bundle)) {
          const match = /^assets\/main-([\w-]+)\.(js|css)$/.exec(file.fileName);
          if (!match) continue;
          const extension = match[2] === 'js' ? 'js' : 'css';
          const stable = 'assets/main.' + extension;
          const source = file.type === 'chunk' ? file.code : file.source;
          this.emitFile({ type: 'asset', fileName: stable, source });
          for (const name of legacy[extension]) {
            if (bundle["assets/" + name]) continue;
            this.emitFile({ type: 'asset', fileName: 'assets/' + name, source });
          }
          for (const page of Object.values(bundle)) {
            if (page.type === 'asset' && page.fileName.endsWith('.html') && typeof page.source === 'string') {
              page.source = page.source.replaceAll(file.fileName, stable + '?v=' + match[1]);
            }
          }
        }
      },
    },
  }],
  build: {
    target: 'es2022',
    rolldownOptions: {
      input: [
        'index.html',
        'about/index.html',
        'projects/index.html', 'skills/index.html', 'contact/index.html', '404.html',
        'achievements/index.html',
        ...projects.map(({ route }) => `projects/${route}/index.html`),
      ],
    },
  },
});
