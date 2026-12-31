import { defineConfig } from 'vite';
import { projects } from './src/projects.ts';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    rolldownOptions: {
      input: [
        'index.html',
        'about/index.html',
        'achievements/index.html',
        ...projects.map(({ route }) => `projects/${route}/index.html`),
      ],
    },
  },
});
